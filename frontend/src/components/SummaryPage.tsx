import "./SummaryPage.css";
import {useEffect, useMemo, useRef, useState} from "react";
import {getFlawCount} from "../service/api";
import {flawColors, flawRecord} from "../types";

const GraphRow = ({data, max}:{data: flawRecord; max: number}) => {
    const widths = useMemo(() => [
        `${data.invalidIscedLevelCount / max * 100}%`,
        `${data.missingCoordsCount / max * 100}%`,
        `${data.invalidAddressCount / max * 100}%`,
        `${data.fiMissingCount / max * 100}%`
    ], [data, max]);

    const orderedColors = useMemo(() => Object.values(flawColors), []);

    const [open, setOpen] = useState(false);
    useEffect(() => {
        setOpen(true);
    }, []);

    return <div className="graphRow">
        <h3>{data.province}</h3>
        <div className={`barContainer ${open ? "open" : ""}`}>
            {widths.map((w, i) => <div key={i} style={{width: w, backgroundColor: orderedColors[i]}}/>)}
        </div>
    </div>;
};

export const SummaryPage = () => {
    const [flawData, setFlawData] = useState<flawRecord[]>([]);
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

    const maxTotal = useMemo(() => {
        const totals = flawData.map(
            (f) => f.fiMissingCount + f.missingCoordsCount + f.invalidIscedLevelCount + f.invalidAddressCount
        );
        return Math.max(...totals);
    }, [flawData]);

    const orderedColors = useMemo(() => Object.values(flawColors), []);

    return <div
        className="summaryContainer"
        ref={ref}
    >
        <h1>Flaw Summary</h1>
        <h3>Distribution of errors in records across provinces</h3>
        <div className="toggle" onClick={() => setIsOpen(!isOpen)}>
            <h3>Summary</h3>
        </div>
        {isOpen && flawData.length > 0 && <div className="graphContainer">
            {flawData.map((f) => <GraphRow key={f.province} data={f} max={maxTotal}/>)}
        </div>}

        <h4 style={{borderColor: orderedColors[0]}}>Invalid ISCED Level</h4>
        <h4 style={{borderColor: orderedColors[1]}}>Missing Coordinates</h4>
        <h4 style={{borderColor: orderedColors[2]}}>Invalid Address</h4>
        <h4 style={{borderColor: orderedColors[3]}}>Unmarked French Immersion</h4>
    </div>;
};