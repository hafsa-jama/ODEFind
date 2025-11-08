import React, {useEffect, useRef, useState} from "react";
import maplibregl, {LngLat, Point, Popup} from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { FeatureCollection, Geometry, GeoJsonProperties } from "geojson";

import {fakeRecords, getFakeMapList} from "../fake/fakeRecords";
import {Record} from "../types";
import {createRoot} from "react-dom/client";

import "./InfoPopup.css";


const InfoPopup = ({record}:{record: Record}) => {
    return <div className="info-popup">
        <h2>{record.name}</h2>
        <p>
            {record.category}<br/>
            {record.auth_name}<br/>
            {record.locality}<br/>
            {record.address}<br/>
            {record.french && "French Immersion"}
        </p>
    </div>;
};

function getPopupAnchor(lngLat: maplibregl.LngLat, map: maplibregl.Map) {
    const px = map.project(lngLat);
    const { width, height } = map.getCanvas();
    console.log(px, width, height);

    if (px.y < height * 0.25) {return "bottom";}
    if (px.y > height * 0.75) {return "top";}
    if (px.x < width * 0.25) {return "right";}
    if (px.x > width * 0.75) {return "left";}
    return "bottom"; // default
}


const Map = () => {
    const mapContainer = useRef<HTMLDivElement | null>(null);
    const [selectedRecord, setSelectedRecord] = useState<{id: string; location: Point} | null>(null);
    const [mapInstance, setMapInstance] = useState<maplibregl.Map | null>(null);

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
                [-40.0300139772,78.2057974508]
            ]
        });
        setMapInstance(map);

        // Add controls
        const nav = new maplibregl.NavigationControl();
        map.addControl(nav, "bottom-right");

        // Display records as markers on the map.
        // TODO: Replace fake records with real database results on backend completion
        // TODO: Color-code the values based on category
        getFakeMapList().forEach((r) => console.log(r.id));

        const dataSource: FeatureCollection<Geometry, GeoJsonProperties> = {
            type: "FeatureCollection", 
            features: getFakeMapList().map((record) => ({
                type: "Feature",
                geometry: {
                    type: "Point",
                    coordinates: [record.xcoord, record.ycoord],
                },
                properties: {
                    category: record.category,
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
            console.log(e.features[0]);

            setSelectedRecord({id: e.features[0].properties.id, location: e.point});
        });

        return () => map.remove();
    }, []);


    useEffect(() => {
        if (!selectedRecord || !mapInstance) {
            return;
        }
        // Simulate fetching record
        const record = fakeRecords.find((r) => r.id === selectedRecord.id);
        if (!record) {
            return;
        }

        // Render popup
        const markerEl = document.createElement("div");
        const root = createRoot(markerEl);
        root.render(<InfoPopup record={record}/>);

        // Put the popup on the map

        const popup = new Popup({
            anchor: "bottom",
            closeButton: false,
        }).setDOMContent(markerEl)
            .setLngLat([record.xcoord, record.ycoord])
            .addTo(mapInstance);
        popup.on("close", () => setSelectedRecord(null));

        // Cleanup on unmount
        // root unmount must be delayed to next render cycle.
        return () => {
            popup.remove();
            setTimeout(() => root.unmount(), 0);
        };
    }, [mapInstance, selectedRecord]);


    return <div style={{ height: "100vh", width: "100vw", overflow: "hidden",}}>
        <div
            ref={mapContainer}
            id="map"
            style={{
                height: "100%",
                width: "100%",
            }}
        />
            
        <div
            style={{
                position: "absolute",
                top: "25px",
                left: "25px",
                backgroundColor: "#ffffff",
                padding: "15px 20px",
                fontWeight: "500",
                fontSize: "25px",
            }}  
        >
                Educational Facilities Acrosss Canada

        </div>
    </div>;
};

export default Map;
