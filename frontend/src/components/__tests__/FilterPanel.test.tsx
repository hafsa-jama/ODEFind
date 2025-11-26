import { render, screen } from "@testing-library/react";
import FilterPanel from "../FilterPanel";

describe("FilterPanel Component", () => {
  const mockSetFilter = jest.fn();

  test("renders the FilterPanel with the correct heading", () => {
    render(<FilterPanel setFilter={mockSetFilter} numValues={10} />);

    const titleElement = screen.getByText(/Filter By/i);
    expect(titleElement).toBeInTheDocument();
  });

  test("edge-case: renders correctly when numValues is 0", () => {
    render(<FilterPanel setFilter={mockSetFilter} numValues={0} />);

    const recordsDisplayed = screen.getByText(/0 records displayed/i);
    expect(recordsDisplayed).toBeInTheDocument();
  });
});
