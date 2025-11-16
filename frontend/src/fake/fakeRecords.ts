import {PartialRecord, Record, RecordList} from "../types";

// A set of three records taken from the CSV for front end testing
// Values are not strictly correspondent to those of the DB,
// and are given variety for the sake of testing.

export const fakeRecords: Record[] = [
    {
        id: "b6326b14a88a60d3c896",
        province: "NL",
        authName: "Newfoundland and Labrador English School District",
        name: "Tricentia Academy",
        address: "Box 129",
        locality: "Arnold's Cove",
        iscedMax: 2,
        iscedMin: 1,
        french: false,
        xCoord: -53.9840877,
        yCoord: 47,
    },
    {
        id: "4b0989cde122afea0a95",
        province: "PE",
        authName: "Public Schools Branch (PSB)",
        name: "Bloomfield Elementary School",
        address: "2472 O'Halloran Road - Rte 145",
        locality: "Bloomfield RR 2",
        iscedMax: 3,
        iscedMin: 3,
        french: true,
        xCoord: -64.19676208496094,
        yCoord: 46.76805877685547,
    },
    {
        id: "79dcae69af352dcf6fc2",
        province: "NB",
        authName: "Anglophone South School District",
        name: "Hampton Elementary School",
        address: "82 School Street",
        locality: "Hampton",
        iscedMax: 3,
        iscedMin: 2,
        french: true,
        xCoord: -65.8277230672798,
        yCoord: 45.534005728807074,
    }
];

export const getFakeMapList = (): RecordList => fakeRecords.map(
    (r): PartialRecord => ({id: r.id, name: r.name, iscedMax: r.iscedMax, iscedMin: r.iscedMin, xCoord: r.xCoord, yCoord: r.yCoord})
);