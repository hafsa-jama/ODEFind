import {Record, RecordList} from "../types";

const API_URL = process.env.NODE_ENV === "development"
    ? "http://localhost:8080/api/records"
    : "/api/records";

export const getAllRecords = async (): Promise<RecordList> => {
    const response = await fetch( `${API_URL}/all`);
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