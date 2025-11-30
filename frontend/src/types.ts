export type Record = {
	id: string;
    province: keyof typeof provinces;
    authName: string;
    name: string;
    address: string;
    locality: string;
    iscedMax: number;
    iscedMin: number
    french: boolean;
	xCoord: number;
    yCoord: number;
    fiMissingFlag: boolean;
    hasCoords: boolean;
    validAddress: boolean;
    validIscedLevel: boolean;
};

export type PartialRecord = {
    id: string;
    iscedMax: number;
    iscedMin: number
    xCoord: number;
    yCoord: number;
    fiMissingFlag: boolean;
    hasCoords: boolean;
    validAddress: boolean;
    validIscedLevel: boolean;
    name?: string;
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

export type flawRecord = {
    fiMissingCount: number;
    invalidAddressCount: number;
    invalidIscedLevelCount: number;
    missingCoordsCount: number;
    province: keyof typeof provinces;
};

export type facilityCount = {
    province: keyof typeof provinces;
    earlyEducationCount: number;
    elementaryCount: number;
    middleCount: number;
    secondaryCount: number;
    postSecondaryCount: number;
};

export const flawColors = {
    isced: "#ffff00",
    coords: "#00ffd0",
    address: "#ff8800",
    fi: "#006fff"
};

export const iscedColors = [
    "#f1dc34",
    "#57af02",
    "#006706",
    "#00a0cc",
    "#5749ff",
    "#8f0000",
];