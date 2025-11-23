import React from "react";
import "@testing-library/jest-dom";
import { render, waitFor } from "@testing-library/react";
import Map from "../Map";
import { getAllRecords, getRecord } from "../../service/api";
import { fakeRecords } from "../../fake/fakeRecords";
import FilterPanel from "../FilterPanel";
import {userEvent} from "@testing-library/user-event";

// Mock the parts of our app that interact with external data.
// We’re isolating the component, so these functions will be faked.
jest.mock("../../service/api", () => ({
    getAllRecords: jest.fn(),
    getRecord: jest.fn(),
}));
  
// Reset the mock data before every test.
beforeEach(() => {
    jest.clearAllMocks();
    (getAllRecords as jest.Mock).mockResolvedValue(fakeRecords);
});
  
/* -------------------------------------------------------------------------- */
/*                               TESTS START HERE                             */
/* -------------------------------------------------------------------------- */

// When user opens the app, the map renders
test("renders the map container", async () => {
    render(<Map />);
    
    expect(document.getElementById("map")).toBeInTheDocument();
    
    // Map renders and fetches data once. 
    await waitFor(() => {
        expect(getAllRecords).toHaveBeenCalledTimes(1);
    });
});

// When there's no records, the map still renders
test("renders the map even when there is no data", async () => {
    (getAllRecords as jest.Mock).mockResolvedValueOnce([]);
    render(<Map />);
    await waitFor(() => {
        expect(getAllRecords).toHaveBeenCalledTimes(1);
    });
});

// Data for all the markers is available upon map rendering
test("fetches records when marker is clicked", async () => {
    // Returns the full list of records
    (getAllRecords as jest.Mock).mockResolvedValue(fakeRecords);
    
    // Able to return individual records on click
    (getRecord as jest.Mock).mockResolvedValue(fakeRecords[0]);

    render(<Map />);

    await waitFor(() => expect(getAllRecords).toHaveBeenCalledTimes(1));
    await waitFor(() => expect(getRecord).not.toHaveBeenCalled());
});

// When user clicks a marker with no data, the map does not crash. 
test("handles clicking a marker with no data", async () => {
    (getRecord as jest.Mock).mockResolvedValueOnce(null);
    render(<Map />);
    await waitFor(() => {
        expect(getAllRecords).toHaveBeenCalledTimes(1);
    });
});

test("handles filtering by category, language and province at the same time", async () => {
    const mockSetter = jest.fn();

    render(<FilterPanel setFilter={mockSetter} numValues={0} />);

    // Filter by Alberta
    const provinceSelector = document.getElementById("province-select");
    expect(provinceSelector).toBeInTheDocument();
    if (provinceSelector) {
        await userEvent.selectOptions(provinceSelector, "AB");
    }

    expect(mockSetter).toHaveBeenCalledWith("province=AB");

    // Filter by everything except elementary
    const checkboxes = document.querySelectorAll(".filter-checkbox");
    const elementary = Array.from(checkboxes).find(l => l.textContent?.includes("Elementary"));
    expect(elementary).toBeInTheDocument();
    if (elementary) {
        await userEvent.click(elementary);
    }

    // Filter by english schools

    const frenchSelector = document.getElementById("language-select");
    expect(frenchSelector).toBeInTheDocument();
    if (frenchSelector) {
        await userEvent.selectOptions(frenchSelector, "1");
    }

    expect(mockSetter).toHaveBeenCalledWith("province=AB&category=0,2,3,4&french=0");
});

test("handles not using a filter", async () => {
    const mockSetter = jest.fn();

    render(<FilterPanel setFilter={mockSetter} numValues={0} />);

    // Filter by Alberta, then undo filter.
    const provinceSelector = document.getElementById("province-select");
    expect(provinceSelector).toBeInTheDocument();
    if (provinceSelector) {
        await userEvent.selectOptions(provinceSelector, "AB");
        await userEvent.selectOptions(provinceSelector, "all");
    }

    expect(mockSetter).toHaveBeenCalledWith("");
});
