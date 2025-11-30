import React, {useMemo} from "react";
import {provinces} from "../types";
import "./Filter.css";

export const ProvinceSelector = ({
    selectedProvince,
    setSelectedProvince,
    allowAll=true,
    exclude=[]
}:{
    selectedProvince:string,
    setSelectedProvince: (province:string) => void,
    allowAll?:boolean,
    exclude?: string[],
}) => {
    const provinceOptions = useMemo(
        () => (
            allowAll ? [["all", "All provinces"]].concat(Object.entries(provinces)) : Object.entries(provinces))
            .filter(s => !exclude.includes(s[0])),
        [allowAll, exclude]);

    return <select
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
    </select>;
};