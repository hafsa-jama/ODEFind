// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import "@testing-library/jest-dom";

// maplibre-gl mock used to pass map initialization 
jest.mock("maplibre-gl", () => {
    const mockMap = {
        addControl: jest.fn(),
        removeControl: jest.fn(),
        on: jest.fn(),
        remove: jest.fn(),
    };

    // returning a mock map instance when a map is created
    const Map = jest.fn(() => mockMap);
    Map.prototype = mockMap;

    // fake functions referenced in Map.tsx
    const NavigationControl = jest.fn();
    const Popup = jest.fn();

    // default export to replace the real library
    return {
        __esModule: true,
        default: { Map, NavigationControl, Popup },
    };
});
