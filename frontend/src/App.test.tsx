import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders title", () => {
    render(<App />);
    const header = screen.getByRole("heading", { name: /ODEFind/i });
    expect(header).toBeInTheDocument();
});
