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

    const [open, setOpen] = useState(true);
    const toggle = () => setOpen(prev => !prev);

    const getLegend = (typeId: number) => {
        if (typeId === 0 || typeId === 1 || typeId === 2 ){
            return "dot-elementary";    
        } 
        if (typeId === 3){
            return "dot-secondary";     
        } 
        if (typeId >= 4){
            return "dot-postsecondary";   
        }              
        return "";
    };
    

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
    
            <div className="filter-header" onClick={toggle}>
                <span className="filter-header-title">ODEFIND</span>
            </div>
    
            <div className="panel-content">
                {open && (
                    <div className="filter-inner">

                        <h3 className="filter-subtitle">{numValues} records displayed</h3>
    
                        <h2 className="filter-title">Filter By</h2>
    
                        <div className="filter-section">
                            <div className="filter-section-title">Province</div>
                            <select
                                className="filter-select"
                                id="province-select"
                                value={selectedProvince}
                                onChange={(e) => setSelectedProvince(e.target.value)}
                            >
                                {provinceOptions.map((prov) => (
                                    <option key={prov[0]} value={prov[0]}>
                                        {prov[1]}
                                    </option>
                                ))}
                            </select>
                        </div>
    
                        <div className="filter-section">
                            <div className="filter-section-title">Facility Type</div>
                            <div className="filter-checkbox-list">
                                {facilityOptions.map((type) => (
                                    <label key={type[0]} className="filter-checkbox">
                                        <span className={`filter-color-dot ${getLegend(type[0])}`}></span>
                                        <span className="filter-label-text">{type[1]}</span>
                                        <input
                                            type="checkbox"
                                            checked={selectedCats.includes(type[0])}
                                            onChange={() => handleTypeClick(type[0])}
                                        />
                                    </label>
                                ))}

                            </div>
                        </div>
    
                        <div className="filter-section">
                            <div className="filter-section-title">Language</div>
                            <select
                                className="filter-select"
                                value={frenchImmersionOnly}
                                id="language-select"
                                onChange={(e) => setFrenchImmersionOnly(Number(e.target.value))}
                            >
                                {languageOptions.map((lang, i) => (
                                    <option key={i} value={i}>
                                        {lang}
                                    </option>
                                ))}
                            </select>
                        </div>
    
                        <div className="filter-reset" onClick={resetFilter}>
                            Reset filter
                        </div>
                    </div>
                )}
            </div>
    
           
            <button className="filter-bottom-toggle" onClick={toggle}>
                {open ? "▲" : "▼"}
            </button>
        </div>
    );
    
    
};

export default FilterPanel;

