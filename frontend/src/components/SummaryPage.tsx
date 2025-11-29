import "./SummaryPage.css";
import {useEffect, useMemo, useRef, useState} from "react";
import {getFacilityComparison, getFlawCount} from "../service/api";
import {facilityCount, flawColors, flawRecord} from "../types";
import {ProvinceSelector} from "./ProvinceSelector";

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

const ComparisonRow = ({val1, val2, max, label}:{val1: number; val2: number, max: number; label: string;}) => {
    const [open, setOpen] = useState(false);
    useEffect(() => {
        setOpen(true);
    }, []);

    const width1 = useMemo(() => `${val1/max*100}%`, [max, val1]);
    const width2 = useMemo(() => `${val2/max*100}%`, [max, val2]);

    return <div style={{flex:1}}>
        <div className="rowLabelContainer">
            <p>{val1}</p>
            <h3>{label}</h3>
            <p>{val2}</p>
        </div>
        <div className="graphRow" style={{justifyContent: "center"}}>
            <div style={{width: "50%", flexDirection: "row"}}>
                <div
                    className={`barContainer leftCurve ${open ? "open" : ""}`}
                    style={{
                        transformOrigin: "right",
                        justifySelf: "right",
                        width: width1,
                        backgroundColor: val1>val2 ? "green" : "red",
                    }}
                />
            </div>
            <div style={{width: "50%", flexDirection: "row", alignContent: "right", justifyContent: "right"}}>
                <div
                    className={`barContainer rightCurve ${open ? "open" : ""}`}
                    style={{
                        transformOrigin: "left",
                        width: width2,
                        backgroundColor: val2>val1 ? "green" : "red"
                    }}
                />
            </div>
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


    const [prov1, setProv1] = useState<string>("AB");
    const [prov2, setProv2] = useState<string>("ON");

    const [comparisonResults, setComparisonResults] = useState<facilityCount[]>([]);
    useEffect(() => {
        const getData = async () => {
            setComparisonResults(await getFacilityComparison(prov1, prov2));
        };
        getData();
    }, [prov1, prov2]);
    
    const comparisonMax = useMemo(() => Math.max(
        ...comparisonResults.map((r) => Math.max(
            ...Object.values(r).filter(
                (v: unknown): v is number => typeof v === "number"
            ) as number[])
        )
    ), [comparisonResults]);

    return <div
        className="summaryContainer"
        ref={ref}
    >
        <div className="contentContainer">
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

            <h1>Compare facilities by province</h1>
            <h3>Province 1</h3>
            <ProvinceSelector selectedProvince={prov1} setSelectedProvince={setProv1} allowAll={false} exclude={[prov2]}/>
            <h3>Province 2</h3>
            <ProvinceSelector selectedProvince={prov2} setSelectedProvince={setProv2} allowAll={false} exclude={[prov1]}/>
            {isOpen && <div className="graphContainer" style={{marginTop: 20}}>
                <ComparisonRow
                    val1={comparisonResults[0].earlyEducationCount}
                    val2={comparisonResults[1].earlyEducationCount}
                    max={comparisonMax}
                    label="Kindergartens"
                />
                <ComparisonRow
                    val1={comparisonResults[0].elementaryCount}
                    val2={comparisonResults[1].elementaryCount}
                    max={comparisonMax}
                    label="Elementary Schools"
                />
                <ComparisonRow
                    val1={comparisonResults[0].middleCount}
                    val2={comparisonResults[1].middleCount}
                    max={comparisonMax}
                    label="Middle Schools"
                />
                <ComparisonRow
                    val1={comparisonResults[0].secondaryCount}
                    val2={comparisonResults[1].secondaryCount}
                    max={comparisonMax}
                    label="High Schools"
                />
                <ComparisonRow
                    val1={comparisonResults[0].postSecondaryCount}
                    val2={comparisonResults[1].postSecondaryCount}
                    max={comparisonMax}
                    label="Post-Secondary schools"
                />
            </div>}

            <div style={{marginTop: 100}}/>
        </div>
    </div>;
};