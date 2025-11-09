export type Record = {
	id: string;
    province: string;
    authName: string;
    name: string;
    address: string;
    locality: string;
    category: string;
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