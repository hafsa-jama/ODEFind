export type Record = {
	id: string; // Not necessarily the unique_id in the csv.
    province: string;
    auth_name: string;
    name: string;
    address: string;
    locality: string;
    category: string; // Type TBD in backend. Assume string.
    french: boolean
	coords: number[]  // TODO: Clarify which type this will be. GeoJSON?
};

export type PartialRecord = {
    id: string;
    category: string;
    coords: number[]
};

export type RecordList = PartialRecord[];