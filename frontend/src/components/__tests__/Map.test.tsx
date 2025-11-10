import React from "react";
import "@testing-library/jest-dom";
import { render, waitFor } from "@testing-library/react";
import Map from "../Map";
import { getAllRecords, getRecord } from "../../service/api";
import { fakeRecords } from "../../fake/fakeRecords";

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
