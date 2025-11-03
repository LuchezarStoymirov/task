import { render, screen, fireEvent } from "@testing-library/react";
import EditButton from "./EditButton";

describe("EditButton", () => {
  it("shows the check icon when isEditing is true", () => {
    render(<EditButton isEditing={true} onClick={jest.fn()} />);
    const img = screen.getByRole("img");
    expect(img).toHaveAttribute("src", "/check-solid-full.svg");
    expect(img).toHaveAttribute("alt", "Finish editing");
  });

  it('shows "user-pen" icon by default when isEditing is false and no variant is passed', () => {
    render(<EditButton isEditing={false} onClick={jest.fn()} />);
    const img = screen.getByRole("img");
    expect(img).toHaveAttribute("src", "/user-pen-solid-full.svg");
    expect(img).toHaveAttribute("alt", "Edit");
  });

  it('shows "pen-to-square" icon when isEditing is false and variant is "square"', () => {
    render(
      <EditButton isEditing={false} variant="square" onClick={jest.fn()} />
    );
    const img = screen.getByRole("img");
    expect(img).toHaveAttribute("src", "/pen-to-square-solid-full.svg");
  });

  it("calls onClick when button is clicked", () => {
    const handleClick = jest.fn();
    render(<EditButton isEditing={false} onClick={handleClick} />);
    const button = screen.getByRole("button");
    fireEvent.click(button);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
