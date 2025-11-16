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
    const popupRef = useRef<Popup | null>(null);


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

            // Remove previous popup before creating new one
            if (popupRef.current) {
                popupRef.current.remove();
                popupRef.current = null;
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
            popupRef.current = popup;
            popup.on("close", () => setSelectedRecord(null));
        };
        fetchAndPlacePopup();
        // Cleanup on unmount
        // root unmount must be delayed to next render cycle.
        return () => {
            if (popup) {popup.remove();}
            if (root) {setTimeout(() => root.unmount(), 0);}
        };
    }, [mapInstance, selectedRecord]);

    // Stores the last searched match ID
    // Avoids flicker when user types
    const lastSearchIdRef = useRef<string | null>(null);

    useEffect(() => {
        if (!mapInstance) {return;}

        // When user clears search input, popup is closed 
        if (searchQuery.trim() === "") {
            setSelectedRecord(null);
        
            if (popupRef.current) {
                popupRef.current.remove();
                popupRef.current = null;
            }

            // Reset last matched ID
            lastSearchIdRef.current = null;
            return;
        }

        const doSearch = async () => {
            const results = await searchRecords(searchQuery);

            // If nothing matches, close popup
            if (results.length === 0) {
                setSelectedRecord(null);
                lastSearchIdRef.current = null;
                return;
            }

            const match = results[0];

            // we check our ref value to see if it's the same as last time
            if (lastSearchIdRef.current === match.id) {
                return; // skip repeat updates
            }

            // Save this ID so next search knows it's the same match
            lastSearchIdRef.current = match.id;

            // Convert map coordinates to screen position
            const screenPoint = mapInstance.project([match.xCoord, match.yCoord]);

            // Update popup target
            setSelectedRecord({
                id: match.id,
                location: new Point(screenPoint.x, screenPoint.y)
            });
        };

        doSearch();

    }, [searchQuery, mapInstance]);


    return ( 
        <div className="container">
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
            <div ref={mapContainer} id="map"/>
        </div>

    );
};

export default Map;
