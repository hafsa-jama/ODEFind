import React, {useEffect, useRef, useState} from "react";
import maplibregl, {Point, Popup} from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { FeatureCollection, Geometry, GeoJsonProperties } from "geojson";

import {flawColors, iscedColors, iscedDisplayStrings, PartialRecord, Record, RecordList} from "../types";
import {createRoot, Root} from "react-dom/client";

import "./Map.css";
import {getAllRecords, getRecord, searchRecords} from "../service/api";
import SearchBar from "./SearchBar";

import FilterPanel from "./FilterPanel";

const InfoPopup = ({record}:{record: Record}) => {
    return (
        <div className="info-popup">
            <div className="popup-header">{record.name}</div>

            <div className="popup-row">
                <span className="popup-label">Level:</span>
                <span className="popup-value">
                    {iscedDisplayStrings[record.iscedMin]} – {iscedDisplayStrings[record.iscedMax]}
                </span>
            </div>

            <div className="popup-row">
                <span className="popup-label">Board:</span>
                <span className="popup-value">{record.authName || "-"}</span>
            </div>

            <div className="popup-row">
                <span className="popup-label">Location:</span>
                <span className="popup-value">{record.locality || "-"}</span>
            </div>

            <div className="popup-row">
                <span className="popup-label">Address:</span>
                <span className="popup-value">{record.address || "-"}</span>
            </div>

            {record.french && (
                <div className="popup-row">
                    <span className="popup-label">Program:</span>
                    <span className="popup-value">French Immersion</span>
                </div>
            )}
        </div>
    );
};

const getInnerPointColor = (record: PartialRecord) => {
    const flawCount = [
        !record.validAddress,
        record.fiMissingFlag,
        !record.hasCoords,
        !record.validIscedLevel
    ].filter(Boolean).length;

    if (flawCount > 1) {
        return "#ff0000";
    }
    if (record.fiMissingFlag) {
        return flawColors.fi;
    }
    if (!record.validIscedLevel) {
        return flawColors.isced;
    }
    if (!record.validAddress) {
        return flawColors.address;
    }
    if (!record.hasCoords) {
        return flawColors.coords;
    }
    return "#00e322";
};

const Map = () => {
    const mapContainer = useRef<HTMLDivElement | null>(null);
    const [selectedRecord, setSelectedRecord] = useState<{id: string; location: Point} | null>(null);
    const [mapInstance, setMapInstance] = useState<maplibregl.Map | null>(null);
    const [allRecords, setAllRecords] = useState<RecordList>([]);
    const [mapLoaded, setMapLoaded] = useState(false);

    const [filter, setFilter] = useState<string>("");
    const [numRecords, setNumRecords] = useState<number>(0);
    const [searchQuery, setSearchQuery] = useState("");
    const [searchResults, setSearchResults] = useState<RecordList>([]);
    const justSelectedRef = useRef(false);


    // Fetch records
    useEffect(() => {
        const updateRecords = async () => {
            const newRecords = await getAllRecords(filter);
            setAllRecords(newRecords);
            setNumRecords(newRecords.length);
        };
        updateRecords();
    }, [filter]);


    useEffect(() => {
        if (!mapContainer.current) {
            return;
        }
        
        // Create map centered and bound to canada.
        const map = new maplibregl.Map({
            container: mapContainer.current,
            // Changing map template
            style: "https://tiles.stadiamaps.com/styles/outdoors.json",
            center: [-96, 58],
            zoom: 3.3,
            maxBounds: [
                [-155.1615842711,40],
                [-40.0300139772,80.2057974508]
            ]
        });
        setMapInstance(map);

        // Add controls
        const nav = new maplibregl.NavigationControl();
        map.addControl(nav, "bottom-right");

        map.on("load", () => {
            map.addSource("provinces", {
                type: "geojson",
                data: "https://raw.githubusercontent.com/codeforgermany/click_that_hood/master/public/data/canada.geojson"
            });
            
            map.addLayer({
                id: "province-fill",
                type: "fill",
                source: "provinces",
                paint: {
                    "fill-color": [
                        "match",
                        ["get", "name"],
                        "Ontario", "#ff9999",
                        "Quebec", "#ffd699",
                        "British Columbia", "#f2aaa7",
                        "Alberta", "#9cff99",
                        "Manitoba", "#d5bdfb",
                        "Saskatchewan", "#f7c6ff",
                        "Nova Scotia", "#cce5ff",
                        "New Brunswick", "#ffe6cc",
                        "Newfoundland and Labrador", "#f2ccff",
                        "Prince Edward Island", "#ffccf2",
                        "Yukon Territory", "#b0c5e8",
                        "Northwest Territories", "#f0e8a1",
                        "Nunavut", "#e6e6ff",
                        "#cccccc"
                    ],
                    "fill-opacity": 0.5
                }
            });
            
            map.addLayer({
                id: "province-outline",
                type: "line",
                source: "provinces",
                paint: {
                    "line-color": "#333",
                    "line-width": 1.2
                }
            });
            
            map.addSource("records", {
                type: "geojson",
                data: {
                    type: "FeatureCollection",
                    features: []
                }
            });

            map.addLayer({
                id: "record-layer",
                type: "circle",
                source: "records",
                paint: {
                    "circle-radius": [
                        "interpolate",
                        ["linear"],
                        ["zoom"],
                        2, 5,   
                        5, 7,  
                        7, 9, 
                        10, 14  
                    ],                    
                    "circle-color": [
                        "case",
                        ["all", ["<=", ["get", "iscedMin"], 1], [">=", ["get", "iscedMax"], 1]], // Elementary-including
                        iscedColors[1],
                        ["==", ["get", "iscedMax"], 0], // Kindergarten
                        iscedColors[0],
                        ["==", ["get", "iscedMin"], 2], // Middle school
                        iscedColors[2],
                        ["==", ["get", "iscedMax"], 3], // High school
                        iscedColors[3],
                        [">=", ["get", "iscedMin"], 4], // Post-secondary
                        iscedColors[4],
                        iscedColors[5] // Outliers
                    ],
                    "circle-stroke-color": ["get", "innerColor"],
                    "circle-stroke-width": 2,
                },
            });

            
            setMapLoaded(true); 
        });

        map.on("click", "record-layer", (e) => {
            if (!e.features?.length) {
                setSelectedRecord(null);
                return;
            }
            setSelectedRecord({id: e.features[0].properties.id, location: e.point});
        });

        return () => map.remove();
    }, []);

    useEffect(() => {

        if (!mapInstance || !mapLoaded){
            return;
        } 

        const data = mapInstance.getSource("records") as maplibregl.GeoJSONSource;
        
        // If no data, we exit
        if (!data){
            return;
        } 

        const dataSource: FeatureCollection<Geometry, GeoJsonProperties> = {
            type: "FeatureCollection", 
            features: allRecords.map((record) => ({
                type: "Feature",
                geometry: {
                    type: "Point",
                    coordinates: [record.xCoord, record.yCoord],
                },
                properties: {
                    iscedMax: record.iscedMax,
                    iscedMin: record.iscedMin,
                    id: record.id,
                    innerColor: getInnerPointColor(record)
                },
            })),
        };

        data.setData(dataSource);
    
    }, [allRecords, mapInstance, mapLoaded]);

    // Popup manager
    useEffect(() => {
        if (!selectedRecord || !mapInstance) {
            return;
        }

        let popup: Popup;
        let root: Root;

        const fetchAndPlacePopup = async () => {
            const record = await getRecord(selectedRecord.id);
            if (!record) {
                return;
            }

            // Render popup
            const markerEl = document.createElement("div");
            root = createRoot(markerEl);
            root.render(<InfoPopup record={record}/>);

            // Put the popup on the map
            popup = new Popup({
                anchor: "bottom",
                closeButton: false,
            }).setDOMContent(markerEl)
                .setLngLat([record.xCoord, record.yCoord])
                .addTo(mapInstance);
            popup.on("close", () => setSelectedRecord(null));
        };
        fetchAndPlacePopup();
        // Cleanup on unmount
        // root unmount must be delayed to next render cycle.
        return () => {
            popup?.remove();
            setTimeout(() => root?.unmount(), 0);
        };
    }, [mapInstance, selectedRecord]);

    useEffect(() => {

        // Skip search after selecting a suggestion
        if (justSelectedRef.current) {
            justSelectedRef.current = false;
            return;  
        }
        const q = searchQuery.trim();

        // If input empty, clear suggestions
        if (q === "") {
            setSearchResults([]);
            return;
        }

        const doSearch = async () => {
            try {
                const results = await searchRecords(q);
                setSearchResults(results ?? "");
            } catch (e) {
                //console.error("Search failed:", e);
                setSearchResults([]);
            }
        };

        doSearch();
    }, [searchQuery]);

    const handleSelectSuggestion = (suggestion: { id: string; label: string }) => {
        if (!mapInstance) {return;}

        // Find the matching record from searchResults
        const rec = searchResults.find(r => r.id === suggestion.id);
        if (!rec) {return;}

        justSelectedRef.current = true;
    
        const screenPoint = mapInstance.project([rec.xCoord, rec.yCoord]);

        setSelectedRecord({
            id: rec.id,
            location: new Point(screenPoint.x, screenPoint.y)
        });

        // Put chosen text into the input
        setSearchQuery(suggestion.label ?? "");

        // Hide suggestions dropdown
        setSearchResults([]);
    };

    return ( 
        <div className="container">
            <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                suggestions={searchResults.map((r) => ({
                    id: r.id,
                    label:  r.name ?? ""
                }))}
                onSelect={handleSelectSuggestion}
            />
            <div ref={mapContainer} id="map"/>
            <FilterPanel setFilter={setFilter} numValues={numRecords}/>
        </div>

    );
};

export default Map;
