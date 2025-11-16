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
    "Elementary School",
    "Middle School",
    "High School",
    "Post-Secondary (College or Vocational)",
];

const FilterPanel: React.FC = () => {
    //Only visual - state is local and isn't connected to the map logic currently
    const [selectedProvince, setSelectedProvince] = useState("All provinces");
    const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
    const [frenchImmersionOnly, setFrenchImmersionOnly] = useState(false);

    const [open, setOpen] = useState(true);
    const toggle = () => setOpen(prev => !prev);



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
            <div className="panel-content">
    
                <div className="filter-header" onClick={toggle}>
                    <span className="filter-header-title">ODEFIND</span>
                </div>
    
                {open && (
                    <div className="filter-inner">
    
                        <h2 className="filter-title">Filter By</h2>
    
                        <div className="filter-section">
                            <div className="filter-section-title">Province</div>
                            <select
                                className="filter-select"
                                value={selectedProvince}
                                onChange={(e) => setSelectedProvince(e.target.value)}
                            >
                                {provinces.map((prov) => (
                                    <option key={prov} value={prov}>
                                        {prov}
                                    </option>
                                ))}
                            </select>
                        </div>
    
                        <div className="filter-section">
                            <div className="filter-section-title">Facility Type</div>
                            <div className="filter-checkbox-list">
                                {facilityTypes.map((type) => (
                                    <label key={type} className="filter-checkbox">
                                        <span>{type}</span>
                                        <input
                                            type="checkbox"
                                            checked={selectedTypes.includes(type)}
                                            onChange={() => handleTypeClick(type)}
                                        />
                                    </label>
                                ))}
                            </div>
                        </div>
    
                        <div className="filter-section">
                            <div className="filter-section-title">Other</div>
                            <label className="filter-checkbox">
                                <span>French Immersion</span>
                                <input
                                    type="checkbox"
                                    checked={frenchImmersionOnly}
                                    onChange={() =>
                                        setFrenchImmersionOnly(!frenchImmersionOnly)
                                    }
                                />
                            </label>
                        </div>
    
                    </div>
                )}
    
            </div>
    
            <button
                className="filter-bottom-toggle"
                onClick={toggle}
            >
                {open ? "▲" : "▼"}
            </button>
        </div>
    );
    
};

export default FilterPanel;

