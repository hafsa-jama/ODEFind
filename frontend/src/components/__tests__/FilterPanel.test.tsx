import { render, screen } from "@testing-library/react";
import FilterPanel from "../FilterPanel";

describe("FilterPanel Component", () => {
    const mockSetFilter = jest.fn(() => "ok");

    test("renders the FilterPanel with the correct heading", () => {
        render(<FilterPanel setFilter={mockSetFilter} numValues={10} />);
        
        expect(screen.getByText(/Filter By/i)).toBeInTheDocument();
        expect(mockSetFilter).toHaveBeenCalled();
    });

    test("edge-case: renders correctly when numValues is 0", () => {
        render(<FilterPanel setFilter={mockSetFilter} numValues={0} />);
        
        expect(screen.getByText(/0 records displayed/i)).toBeInTheDocument();
        expect(mockSetFilter).toHaveBeenCalled();
    });
});

