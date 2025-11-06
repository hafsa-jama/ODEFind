import React, {useEffect, useMemo} from "react";
import {Record} from "../types";
import {fakeRecords} from "../fake/fakeRecords";
import "./InfoPopup.css";

const POPUP_HEIGHT = 300;
const POPUP_WIDTH = 250;
const MARGIN = 50;

const InfoPopup = ({record, position}:{record: Record; position: number[]}) => {
    return <div className="info-popup" style={{top: position[1], left: position[0]}}>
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

// TODO: figure out how to send record and click info
export const PopupManager = () => {
    const record = useMemo(() => fakeRecords[0], []);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [lastClick, setLastClick] = React.useState([0, 0]);

    useEffect(() => {
        const onClick = (e: MouseEvent) => {
            console.log(e);

            // Bind X position to be on the screen
            // Make Y position be above the mouse unless this would put it out of bounds.
            setLastClick([
                Math.min(
                    Math.max(e.clientX - POPUP_WIDTH / 2, MARGIN),
                    window.innerWidth - POPUP_WIDTH - MARGIN
                ),
                e.clientY > POPUP_HEIGHT + MARGIN ?
                    e.clientY - POPUP_HEIGHT - MARGIN :
                    e.clientY + MARGIN
            ]);
        };

        document.addEventListener("click", onClick);
        return () => {
            document.removeEventListener("click", onClick);
        };
    }, []);

    return <div className="popup-manager">
        <InfoPopup record={record} position={lastClick}/>
    </div>;
};