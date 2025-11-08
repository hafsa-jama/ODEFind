import {PartialRecord, Record, RecordList} from "../types";

// A set of three records taken from the CSV for front end development use
// until backend is functional. Note - types are subject to change.

export const fakeRecords: Record[] = [
    {
        id: "b6326b14a88a60d3c896",
        province: "NL",
        auth_name: "Newfoundland and Labrador English School District",
        name: "Tricentia Academy",
        address: "Box 129",
        locality: "Arnold's Cove",
        category: "elementary",
        french: false,
        xcoord: -53.9840877,
        ycoord: 47,
    },
    {
        id: "4b0989cde122afea0a95",
        province: "PE",
        auth_name: "Public Schools Branch (PSB)",
        name: "Bloomfield Elementary School",
        address: "2472 O'Halloran Road - Rte 145",
        locality: "Bloomfield RR 2",
        category: "elementary",
        french: true,
        xcoord: -64.19676208496094,
        ycoord: 46.76805877685547,
    },
    {
        id: "79dcae69af352dcf6fc2",
        province: "NB",
        auth_name: "Anglophone South School District",
        name: "Hampton Elementary School",
        address: "82 School Street",
        locality: "Hampton",
        category: "elementary",
        french: true,
        xcoord: -65.8277230672798,
        ycoord: 45.534005728807074
    }
];

export const getFakeMapList = (): RecordList => fakeRecords.map(
    (r): PartialRecord => ({id: r.id, category: r.category, xcoord: r.xcoord, ycoord: r.ycoord})
);