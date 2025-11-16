import React, {useCallback, useEffect, useMemo, useState} from "react";
import "./FilterPanel.css";
import {iscedDisplayStrings, provinces} from "../types";

const languageOptions = [
    "Any",
    "English-only",
    "French Immersion"
];

const FilterPanel = ({setFilter, numValues}:{setFilter: (filter: string) => void; numValues: number}) => {
    const provinceOptions = useMemo(() => [["all", "All provinces"]].concat(Object.entries(provinces)), []);
    const facilityOptions: [number, string][] = useMemo(() => iscedDisplayStrings.map((val, i) => [i, val]), []);

    const [selectedProvince, setSelectedProvince] = useState<string>("all");
    const [selectedCats, setSelectedCats] = useState<number[]>(facilityOptions.map(f => f[0]));
    const [frenchImmersionOnly, setFrenchImmersionOnly] = useState<number>(0);

    const handleTypeClick = (type: number) => {
        //Make a copy so it doesn't mutate state directly
        const updatedTypes = [...selectedCats];

        //if type already select, remove it
        if (updatedTypes.includes(type)) {
            const index = updatedTypes.indexOf(type);
            updatedTypes.splice(index, 1); //remove it
        }
        //if type not selected, add it
        else{
            updatedTypes.push(type);
        }
        setSelectedCats(updatedTypes);
    };

    useEffect(() => {
        // Generate filter arg with the format:
        // province=AB&category=x,y,z&french=1
        let filter = "";
        if (selectedProvince !== "all") {
            filter = `province=${selectedProvince}`;
        }
        if (selectedCats.length && selectedCats.length < facilityOptions.length) {
            if (filter.length) {
                filter += "&";
            }
            filter += "category=";
            selectedCats.forEach((c) => filter += `${c},`);
            filter = filter.slice(0, filter.length-1);
        }
        if (frenchImmersionOnly) {
            if (filter.length) {
                filter += "&";
            }
            filter += `french=${frenchImmersionOnly-1}`;
        }
        setFilter(filter);
    }, [
        facilityOptions.length,
        frenchImmersionOnly,
        provinceOptions.length,
        selectedCats,
        selectedProvince,
        setFilter
    ]);

    const resetFilter = useCallback(() => {
        setSelectedProvince("all");
        setFrenchImmersionOnly(0);
        setSelectedCats(facilityOptions.map(f => f[0]));
    }, [facilityOptions]);
    
    return (
        <div className="filter-panel">
            <h2 className="filter-title">Filters</h2>
            <h3>{numValues} records displayed</h3>
            {/*Province section */}
            <div className="filter-section">
                <div className="filter-section-title">Province</div>
                <select
                    className="filter-select"
                    value={selectedProvince ?? "All provinces"}
                    onChange={(e) => setSelectedProvince(e.target.value)}>
                    {provinceOptions.map((prov) => (
                        <option key={prov[0]} value={prov[0]}>{prov[1]}</option>
                    ))}
                </select>
            </div>
            {/* Facility Type Checkboxes*/}
            <div className="filter-section">
                <div className="filter-section-title"> Facility Type </div>
                <div className="filter-checkbox-list">
                    {facilityOptions.map((type) => (
                        <label key={type[0]} className="filter-checkbox">
                            <input
                                type="checkbox"
                                checked={selectedCats.includes(type[0])}
                                onChange={() => handleTypeClick(type[0])}
                            />
                            {type[1]}
                        </label>
                    ))}
                </div>
            </div>
            {/* French Immersion toggle */}
            <div className="filter-section" style={{flexDirection: "row"}}>
                <div className="filter-section-title">Language</div>
                <select
                    className="filter-select"
                    value={frenchImmersionOnly}
                    onChange={(e) => setFrenchImmersionOnly(Number(e.target.value))}>
                    {languageOptions.map((lang, i) => <option key={i} value={i}>{lang}</option>)}
                </select>
            </div>
            <div className="filter-reset" onClick={resetFilter}>
                Reset filter
            </div>
        </div>
    );
};

export default FilterPanel;

