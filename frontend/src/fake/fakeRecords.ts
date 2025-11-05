import {PartialRecord, Record, RecordList} from "../types";

// A set of three records taken from the CSV for front end development use
// until backend is functional. Note - types are subject to change.

export const fakeRecords: Record[] = [
    {
        id: "1",
        province: "NL",
        auth_name: "Newfoundland and Labrador English School District",
        name: "Tricentia Academy",
        address: "Box 129",
        locality: "Arnold's Cove",
        category: "elementary",
        french: false,
        coords: [-53.9840877, 47.7650123]
    },
    {
        id: "2",
        province: "PE",
        auth_name: "Public Schools Branch (PSB)",
        name: "Bloomfield Elementary School",
        address: "2472 O'Halloran Road - Rte 145",
        locality: "Bloomfield RR 2",
        category: "elementary",
        french: true,
        coords: [-64.19676208496094, 46.76805877685547]
    },
    {
        id: "3",
        province: "NB",
        auth_name: "Anglophone South School District",
        name: "Hampton Elementary School",
        address: "82 School Street",
        locality: "Hampton",
        category: "elementary",
        french: true,
        coords: [-65.8277230672798, 45.534005728807074]
    }
];

export const getFakeMapList = (): RecordList => fakeRecords.map(
    (r): PartialRecord => ({id: r.id, category: r.category, coords: r.coords})
);