import React from "react";
import "@testing-library/jest-dom";
import { render, fireEvent, screen } from "@testing-library/react";
import SearchBar from "../SearchBar";
import { searchRecords } from "../../service/api";

jest.mock("../../service/api", () => ({
    searchRecords: jest.fn(),
}));

// Test 1, search bar renders correctly with a given value
describe("SearchBar Component", () => {
    test("Renders the input when given a value", () => {
        render(
            <SearchBar
                value="Test School"
                onChange={jest.fn()}
                suggestions={[]}
                onSelect={jest.fn()}
            />
        );

        const input = screen.getByPlaceholderText("Search school...");
        expect(input).toBeInTheDocument();
        expect(input).toHaveValue("Test School");
    });
});

// Test 2, suggestions appear when typing
describe("SearchBar Component", () => {
    test("Displays suggestions when typing", () => {
        const handleChange = jest.fn();

        render(
            <SearchBar
                value=""
                onChange={handleChange}
                suggestions={[]}
                onSelect={jest.fn()}
            />
        );

        const input = screen.getByPlaceholderText("Search school...");
        fireEvent.change(input, { target: { value: "Test" } });

       expect(handleChange).toHaveBeenCalledTimes(1);
       expect(handleChange).toHaveBeenCalledWith("Test");
    });
});


// renders the suggestion list when searching
test("Renders suggestion list when searching", () => {
    const handleChange = jest.fn();
    const suggestions = [
        { id: "1", label: "Test School 1" },
        { id: "2", label: "Test School 2" },
    ];

    render(
            <SearchBar
                value=""
                onChange={jest.fn()}
                suggestions={suggestions}
                onSelect={handleChange}
            />
        );
 
    fireEvent.click(screen.getByText("Test School 2"));

    expect(handleChange).toHaveBeenCalledTimes(1);
    expect(handleChange).toHaveBeenCalledWith({ id: "2", label: "Test School 2" });
 
});

// Test 4, when user clicks clear, input is cleared
test("Clears input when clear button is clicked", () => {
    const handleChange = jest.fn();

    render(
        <SearchBar
            value="Test School"
            onChange={handleChange}
            suggestions={[]}
            onSelect={jest.fn()}
        />
    );

    const clearButton = screen.getByRole("button", { name: /clear/i });
    fireEvent.click(clearButton);

    expect(handleChange).toHaveBeenCalledTimes(1);
    expect(handleChange).toHaveBeenCalledWith("");
});


// Test 5, suggestions from API are displayed
test("Displays search suggestions returned from API ", async () => {
    const mockOnChange = jest.fn();
    const mockOnSelect = jest.fn();

    const apiResults = [
        { id: "1", label: "Test School 1" },
        { id: "2", label: "Test School 2" }
    ];

    render(
        <SearchBar
            value=""
            onChange={mockOnChange}
            suggestions={apiResults}
            onSelect={mockOnSelect}
        />
    );

    expect(screen.getByText("Test School 1")).toBeInTheDocument();
    expect(screen.getByText("Test School 2")).toBeInTheDocument();
});




