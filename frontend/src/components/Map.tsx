import React, {useEffect, useRef, useState} from "react";
import maplibregl, {Point, Popup} from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { FeatureCollection, Geometry, GeoJsonProperties } from "geojson";

import {iscedDisplayStrings, Record, RecordList} from "../types";
import {createRoot, Root} from "react-dom/client";

import "./Map.css";
import {getAllRecords, getRecord, searchRecords} from "../service/api";
import SearchBar from "./SearchBar";


const InfoPopup = ({record}:{record: Record}) => {
    return <div className="info-popup">
        <h2>{record.name}</h2>
        <p>
            {iscedDisplayStrings[record.iscedMin]}<br/>
            {iscedDisplayStrings[record.iscedMax]}<br/>
            {record.authName}<br/>
            {record.locality}<br/>
            {record.address}<br/>
            {record.french && "French Immersion"}
        </p>
    </div>;
};

const Map = () => {
    const mapContainer = useRef<HTMLDivElement | null>(null);
    const [selectedRecord, setSelectedRecord] = useState<{id: string; location: Point} | null>(null);
    const [mapInstance, setMapInstance] = useState<maplibregl.Map | null>(null);
    const [allRecords, setAllRecords] = useState<RecordList>([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [searchResults, setSearchResults] = useState<RecordList>([]);
    const justSelectedRef = useRef(false);


    // Fetch records
    useEffect(() => {
        const updateRecords = async () => {
            setAllRecords(await getAllRecords());
        };
        updateRecords();
    }, []);


    useEffect(() => {
        if (!mapContainer.current) {
            return;
        }
        
        // Create map centered and bound to canada.
        const map = new maplibregl.Map({
            container: mapContainer.current,
            style: "https://demotiles.maplibre.org/style.json",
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

        // Display records as markers on the map.
        // TODO: Color-code the values based on category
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
                    id: record.id
                },
            })),
        };

        // Adding coordinate data to the map
        map.on("load", () => {
            map.addSource("records", {
                type: "geojson",
                data: dataSource,
            });

            map.addLayer({
                id: "record-layer",
                type: "circle",
                source: "records",
                paint: {
                    "circle-radius": 7,
                    "circle-color": "#cc3f35",
                    "circle-stroke-color": "#fffff4",
                    "circle-stroke-width": 3,
                },
            });
        });

        map.on("click", "record-layer", (e) => {
            if (!e.features?.length) {
                setSelectedRecord(null);
                return;
            }
            setSelectedRecord({id: e.features[0].properties.id, location: e.point});
        });

        return () => map.remove();
    }, [allRecords]);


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
            if (root) {
                setTimeout(() => root.unmount(), 0);
            }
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
                setSearchResults(results);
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
        setSearchQuery(suggestion.label);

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
                    label:  r.name
                }))}
                onSelect={handleSelectSuggestion}
            />
            <div ref={mapContainer} id="map"/>
        </div>

    );
};

export default Map;
