import { render, screen, fireEvent } from "@testing-library/react";
import ParentComponent from "./ParentComponent";

describe("<ParentComponent/>", () => {
  test("Updates the parent component text when the child component button is clicked", () => {
    render(<ParentComponent />);
    const inputElement = screen.getByRole("textbox");
    const buttonElement = screen.getByRole("button", { name: /submit/i });

    fireEvent.change(inputElement, { target: { value: "hola" } });
    fireEvent.click(buttonElement);

    const updatedText = screen.getByText(/Text: hola/i);
    expect(updatedText).toBeInTheDocument();
  });
});
