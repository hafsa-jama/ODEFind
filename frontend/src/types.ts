export type Record = {
	id: string; // Not necessarily the unique_id in the csv.
    province: string;
    authName: string;
    name: string;
    address: string;
    locality: string;
    category: string; // Type TBD in backend. Assume string.
    french: boolean;
	xCoord: number;
    yCoord: number;
    xcoord: number;
    ycoord: number;
};

export type PartialRecord = {
    id: string;
    category: string;
    xCoord: number;
    yCoord: number;
};

export type RecordList = PartialRecord[];