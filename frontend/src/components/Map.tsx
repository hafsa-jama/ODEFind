import { useEffect, useRef } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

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
                [-147.1615842711,40],[-48.0300139772,78.2057974508]
            ]
        });

        // Add controls
        const nav = new maplibregl.NavigationControl();
        map.addControl(nav, "bottom-right");

        // Display records.
        // TODO: Replace fake records with real database results on backend completion
        // TODO: Color-code the values based on category
        const records = getFakeMapList();
        records.forEach((record) => {
            //marker to display based off coordinates
            new maplibregl.Marker({color: "#cc3f35"})
                .setLngLat([record.xcoord, record.ycoord])
                .addTo(map);
        });

        return () => map.remove();
    }, []);

    return  <div>
        <div
            ref={mapContainer}
            id="map"
            style={{
                height: "100vh",
                width: "100vw",
                overflow: "hidden",
            }}
        />
    </div>;
};

export default Map;
