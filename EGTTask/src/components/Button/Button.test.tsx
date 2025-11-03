import { render, screen, fireEvent } from "@testing-library/react";
import Button from "./Button";

describe("Button", () => {
  it("renders children correctly", () => {
    render(<Button variant="submit">Click Me</Button>);
    expect(screen.getByText("Click Me")).toBeInTheDocument();
  });

  it("applies correct class for submit variant", () => {
    const { container } = render(<Button variant="submit">Submit</Button>);
    expect(container.firstChild).toHaveClass("main");
    expect(container.firstChild).toHaveClass("submit");
  });

  it("applies correct class for cancel variant", () => {
    const { container } = render(<Button variant="cancel">Cancel</Button>);
    expect(container.firstChild).toHaveClass("main");
    expect(container.firstChild).toHaveClass("cancel");
  });

  it("calls onClick when clicked", () => {
    const handleClick = jest.fn();
    render(
      <Button variant="submit" onClick={handleClick}>
        Click
      </Button>
    );
    fireEvent.click(screen.getByText("Click"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("passes additional props like type", () => {
    render(
      <Button variant="submit" type="submit">
        Submit
      </Button>
    );
    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("type", "submit");
  });
});
