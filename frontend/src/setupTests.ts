// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import "@testing-library/jest-dom";

// maplibre-gl mock used to pass map initialization 
jest.mock("maplibre-gl", () => {
    // mockMap automatically creates a fake method which is called
    const mockMap: any = new Proxy({}, {
      get: (target) => jest.fn(), 
    });

  // returning a mock map instance when a map is created
  const Map = jest.fn(() => mockMap);
  Map.prototype = mockMap;

  const NavigationControl = jest.fn();
  const Popup = jest.fn();

  // Creating a default export to replace the real library
  return {
    __esModule: true,
    default: { Map, NavigationControl, Popup },
  };
});
