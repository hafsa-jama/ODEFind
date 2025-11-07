import {Record, RecordList} from "../types";

const API_URL = "/api/records";

console.log("API_URL:", API_URL);

export const getAllRecords = async (): Promise<RecordList> => {
    try {
        const response = await fetch( `${API_URL}/all`);
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error("Error fetching notes:", error);
        return [];
    }
};

export const getRecord = async (id: number): Promise<Record> => {
    const response = await fetch(`${API_URL}/get/${id}`);
    if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
    }
    return await response.json();
};