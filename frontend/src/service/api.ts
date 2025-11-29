import {facilityCount, flawRecord, Record, RecordList} from "../types";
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

export const getFlawCount = async (): Promise<flawRecord[]> => {
    const response = await fetch(`${API_URL}/flaw-count`);
    if (!response.ok) {throw new Error("Flaw request failed");}
    return await response.json();
};

export const getFacilityComparison = async (prov1: string, prov2: string): Promise<facilityCount[]> => {
    console.log(`${API_URL}/facility-count?p1=ON&p2=AB`);
    const response = await fetch(`${API_URL}/facility-count?p1=${prov1}&p2=${prov2}`);
    if (!response.ok) {throw new Error(`Comparison failed: ${response}`);}
    const result = (await response.json()) as facilityCount[];
    if (result.length !== 2) {
        throw new Error(`Invalid result length: ${result}`);
    }
    // Make sure results are correctly sorted - prov1 comes first
    result.sort((r1) => r1.province === prov1 ? -1: 1);
    return result;
};