import {flawRecordList, Record, RecordList} from "../types";
import {API_URL} from "./serviceEnv";

export const getAllRecords = async (filter: string): Promise<RecordList> => {
    const response = await fetch( `${API_URL}/all?${filter}`);
    if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
    }
    return await response.json();
};

export const getRecord = async (id: string): Promise<Record> => {
    const response = await fetch(`${API_URL}/get/${id}`);
    if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
    }
    return await response.json();
};

export const searchRecords = async (query: string): Promise<RecordList> => {
    const response = await fetch(`${API_URL}/search?query=${encodeURIComponent(query)}`);
    if (!response.ok) {throw new Error("Search failed");}
    return await response.json();
};

export const getFlawCount = async (): Promise<flawRecordList> => {
    const response = await fetch(`${API_URL}/count`);
    if (!response.ok) {throw new Error("Search failed");}
    return await response.json();
};
