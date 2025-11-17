import {Record, RecordList} from "../types";

const API_URL = process.env.NODE_ENV === "development"
    ? "http://localhost:8080/records"
    : "/records";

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

