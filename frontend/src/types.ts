export type Record = {
	id: string; // Not necessarily the unique_id in the csv.
    province: string;
    auth_name: string;
    name: string;
    address: string;
    locality: string;
    category: string; // Type TBD in backend. Assume string.
    french: boolean;
	xcoord: number;
    ycoord: number;
};

export type PartialRecord = {
    id: string;
    category: string;
    xcoord: number;
    ycoord: number;
};

export type RecordList = PartialRecord[];