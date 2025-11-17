export type Record = {
	id: string;
    province: string;
    authName: string;
    name: string;
    address: string;
    locality: string;
    iscedMax: number;
    iscedMin: number
    french: boolean;
	xCoord: number;
    yCoord: number;
};

export type PartialRecord = {
    id: string;
    name: string;
    iscedMax: number;
    iscedMin: number
    xCoord: number;
    yCoord: number;
};

export type RecordList = PartialRecord[];

export const iscedDisplayStrings = [
    "Early Childhood Education",
    "Elementary School",
    "Middle school",
    "High school",
    "Post-Secondary"
];

export const provinces = {
    AB: "Alberta",
    BC: "British Columbia",
    MB: "Manitoba",
    NB: "New Brunswick",
    NL: "Newfoundland and Labrador",
    NS: "Nova Scotia",
    ON: "Ontario",
    PE: "Prince Edward Island",
    QC: "Quebec",
    SK: "Saskatchewan",
    NT: "Northwest Territories",
    NU: "Nunavut",
    YT: "Yukon",
};