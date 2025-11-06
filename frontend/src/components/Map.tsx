import { useEffect, useRef } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";


const Map = () => {
    const mapContainer = useRef<HTMLDivElement | null>(null);

    useEffect(() => {

        if (!mapContainer.current) {
            return;
        }
        
        // create the map (this is your snippet, React-style)
        const map = new maplibregl.Map({
            container: mapContainer.current, // container id
            style: "https://demotiles.maplibre.org/style.json", //style URL
            center: [-96.81, 62.24], //lng and lat of canada center
            zoom: 3.5, //starting zoom 
        });

        //adding in controls to control zoom + rotation
        const nav = new maplibregl.NavigationControl();
        map.addControl(nav, "bottom-right");

        //adding in records
        import("../fake/fakeRecords").then(({fakeRecords: records}) => {
            records.forEach((record) => {
                if (typeof record.xcoord !== "number" ||
                    typeof record.ycoord !== "number" ||
                    record.ycoord < 0 //below canada is cut off
                ){
                    return;
                }

                //marker to display based off coordinates
                new maplibregl.Marker({color: "#cc3f35"})
                    .setLngLat([record.xcoord, record.ycoord])
                    .addTo(map);

            });
        });

        //cleaning to prevent map stack 
        return () => map.remove();
    }, []);

    return (
        
        
        <div>
            <div
                ref={mapContainer}
                id="map"
                style={{ 
                    height: "100vh", 
                    width: "100%", 
                    overflow: "hidden",
                }}
            />

        </div>

    );
};

export default Map;
