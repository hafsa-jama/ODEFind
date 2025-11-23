import "./SummaryPage.css";
import {useEffect, useRef, useState} from "react";
import {getFlawCount} from "../service/api";
import {flawRecordList} from "../types";

export const SummaryPage = () => {
    const [flawData, setFlawData] = useState<flawRecordList>([]);
    const [isOpen, setIsOpen] = useState(false);

    const ref = useRef<HTMLDivElement>(null);

    // Fetch data
    useEffect(() => {
        const updateData = async () => setFlawData(await getFlawCount());
        updateData();
    }, []);

    // Manage classes on open and close
    useEffect(() => {
        if (isOpen) {
            ref.current?.classList.add("open");
            return;
        }
        ref.current?.classList.remove("open");
    }, [isOpen]);

    return <div
        className="summaryContainer"
        ref={ref}
    >
        <h1>Flaw Summary</h1>
        <div className="toggle" onClick={() => setIsOpen(!isOpen)}>
            <h3>Summary</h3>
        </div>
    </div>;
};