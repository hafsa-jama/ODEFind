import { useEffect, useRef } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { FeatureCollection, Geometry, GeoJsonProperties } from "geojson";

import {getFakeMapList} from "../fake/fakeRecords";


const Map = () => {
    const mapContainer = useRef<HTMLDivElement | null>(null);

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
                [-147.1615842711,40],
                [-48.0300139772,78.2057974508]
            ]
        });

        // Add controls
        const nav = new maplibregl.NavigationControl();
        map.addControl(nav, "bottom-right");

        // Display records as markers on the map.
        // TODO: Replace fake records with real database results on backend completion
        // TODO: Color-code the values based on category
        const dataSource: FeatureCollection<Geometry, GeoJsonProperties> = {
            type: "FeatureCollection", 
            features: getFakeMapList().map((record) => ({
                type: "Feature",
                geometry: {
                    type: "Point",
                    coordinates: [record.xcoord, record.ycoord],
                },
                properties: {
                    attributes: {
                        id: record.id,
                        category: record.category,
                    },
                },
            })),
        };

        // Adding coordinate data to the map
        map.on("load", () => {
            map.addSource("test-source", {
                type: "geojson",
                data: dataSource,
            });

            map.addLayer({
                id: "test-layer",
                type: "circle",
                source: "test-source",
                paint: {
                    "circle-radius": 7,
                    "circle-color": "#cc3f35",
                    "circle-stroke-color": "#fffff4",
                    "circle-stroke-width": 3,
                },
            });
        });

        return () => map.remove();
    }, []);

    return  (

        <div style={{ height: "100%", width: "100%"}}>
            <div
                ref={mapContainer}
                id="map"
                style={{
                    height: "100vh",
                    width: "100vw",
                    overflow: "hidden",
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


        </div>
        
  


    );
};

export default Map;
