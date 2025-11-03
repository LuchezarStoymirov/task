import { render, screen, fireEvent } from "@testing-library/react";
import InputField from "./InputField";

describe("InputField", () => {
  const baseProps = {
    label: "Name",
    value: "John",
    onChange: jest.fn(),
    fieldKey: "name",
    showError: false,
  };

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("renders the label correctly", () => {
    render(<InputField {...baseProps} />);
    expect(screen.getByText("Name")).toBeInTheDocument();
  });

  it("renders the required asterisk when required is true", () => {
    render(<InputField {...baseProps} required />);
    expect(screen.getByText(/Name.*\*/)).toBeInTheDocument();
  });

  it("calls onChange when user types", () => {
    render(<InputField {...baseProps} />);
    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "Jane" } });
    expect(baseProps.onChange).toHaveBeenCalledWith("Jane");
  });

  it("shows error message when showError is true", () => {
    render(<InputField {...baseProps} showError />);
    expect(screen.getByText("This field is required")).toBeInTheDocument();
  });

  it("adds the invalid style when showError is true", () => {
    render(<InputField {...baseProps} showError />);
    const input = screen.getByRole("textbox");
    expect(input.className).toMatch(/invalid/);
  });

  it("renders input as read-only when type is 'view'", () => {
    render(<InputField {...baseProps} type="view" />);
    const input = screen.getByRole("textbox");
    expect(input).toHaveAttribute("readOnly");
  });

  it("applies the 'viewOnly' style when type is 'view'", () => {
    render(<InputField {...baseProps} type="view" />);
    const input = screen.getByRole("textbox");
    expect(input.className).toMatch(/viewOnly/);
  });
});
