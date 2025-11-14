import React, {useState} from "react";
import "./FilterPanel.css";

const provinces = [
    "All provinces",
    "Alberta",
    "British Columbia",
    "Manitoba",
    "New Brunswick",
    "Newfoundland and Labrador",
    "Nova Scotia",
    "Ontario",
    "Prince Edward Island",
    "Quebec",
    "Saskatchewan",
    "Northwest Territories",
    "Nunavut",
    "Yukon",
];

const facilityTypes = [
    "Early Childhood Education",
    "Primary Education",
    "Middle School (Grades 6-8)",
    "Secondary Education",
    "Post-Secondary Education",
];

const FilterPanel: React.FC = () => {
    //Only visual - state is local and isn't connected to the map logic currently
    const [selectedProvince, setSelectedProvince] = useState("All provinces");
    const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
    const [frenchImmersionOnly, setFrenchImmersionOnly] = useState(false);

    const handleTypeClick = (type: string) => {
        //Make a copy so it doesn't mutate state directly
        const updatedTypes = [...selectedTypes];

        //if type already select, remove it
        if (updatedTypes.includes(type)) {
            const index = updatedTypes.indexOf(type);
            updatedTypes.splice(index, 1); //remove it
        }
        //if type not selected, add it
        else{
            updatedTypes.push(type);
        }
        setSelectedTypes(updatedTypes);

    };
    
    return (
        <div className="filter-panel">
            <h2 className="filter-title">Filters</h2>
            {/*Province section */}
            <div className="filter-section">
                <div className="filter-section-title">Province</div>
                <select
                    className="filter-select"
                    value={selectedProvince}
                    onChange={(e) => setSelectedProvince(e.target.value)}>
                    {provinces.map((prov) => (
                        <option key={prov} value={prov}>
                            {prov}
                        </option>
                    ))}
                </select>
            </div>
            {/* Facility Type Checkboxes*/}
            <div className="filter-section">
                <div className="filter-section-title"> Facility Type </div>
                <div className="filter-checkbox-list">
                    {facilityTypes.map((type) => (
                        <label key={type} className="filter-checkbox">
                            <input
                                type="checkbox"
                                checked={selectedTypes.includes(type)}
                                onChange={() => handleTypeClick(type)}
                            >
                            </input>
                            {type}
                        </label>
                    ))}
                </div>
            </div>
            {/* French Immersion toggle */}
            <div className="filter-section">
                <div className="filter-section-title">Other</div>
                <label className="filter-checkbox">
                    <input 
                        type="checkbox"
                        checked={frenchImmersionOnly}
                        onChange={() => setFrenchImmersionOnly(!frenchImmersionOnly)}>

                    </input>
                        French Immersion
                </label>
            </div>
        </div>
    );
};

export default FilterPanel;

