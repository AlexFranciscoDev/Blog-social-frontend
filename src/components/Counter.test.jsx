import { render, screen, fireEvent } from "@testing-library/react";
import Counter from "./Counter";
import { expect } from "vitest";

describe("<Counter />", () => {
    test("renders de counter component", () => {
        render(<Counter/>); 
        const countElement = screen.getByText(/Count:/i);
        const buttonElement = screen.getByText(/Increment/i);
        expect(countElement).toBeInTheDocument();
        expect(buttonElement).toBeInTheDocument();
    })

    test("increments the count when the button is clicked", () => {
        render(<Counter/>);
        const buttonElement = screen.getByText(/Increment/i);
        // Hacer que se pulse el botón
        fireEvent.click(buttonElement)
        const countElement = screen.getByText(/Count: 1/i);
        expect(countElement).toBeInTheDocument();
    })
})