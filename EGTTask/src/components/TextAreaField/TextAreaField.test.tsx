import { render, screen, fireEvent } from "@testing-library/react";
import TextAreaField from "./TextAreaField";

describe("TextAreaField", () => {
  const baseProps = {
    label: "Description",
    value: "Some text",
    onChange: jest.fn(),
    fieldKey: "desc",
    showError: false,
  };

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("renders the label", () => {
    render(<TextAreaField {...baseProps} />);
    expect(screen.getByText("Description")).toBeInTheDocument();
  });

  it("shows required asterisk when required is true", () => {
    render(<TextAreaField {...baseProps} required />);
    expect(screen.getByText(/Description.*\*/)).toBeInTheDocument();
  });

  it("renders with default value", () => {
    render(<TextAreaField {...baseProps} />);
    expect(screen.getByRole("textbox")).toHaveValue("Some text");
  });

  it("calls onChange when user types", () => {
    render(<TextAreaField {...baseProps} />);
    const textarea = screen.getByRole("textbox");
    fireEvent.change(textarea, { target: { value: "New value" } });
    expect(baseProps.onChange).toHaveBeenCalledWith("New value");
  });

  it("shows error message when showError is true", () => {
    render(<TextAreaField {...baseProps} showError />);
    expect(screen.getByText("This field is required")).toBeInTheDocument();
  });

  it("applies invalid class when showError is true", () => {
    render(<TextAreaField {...baseProps} showError />);
    const textarea = screen.getByRole("textbox");
    expect(textarea.className).toMatch(/invalid/);
  });

  it("renders as read-only when type is 'view'", () => {
    render(<TextAreaField {...baseProps} type="view" />);
    const textarea = screen.getByRole("textbox");
    expect(textarea).toHaveAttribute("readOnly");
  });

  it("applies viewOnly class when type is 'view'", () => {
    render(<TextAreaField {...baseProps} type="view" />);
    const textarea = screen.getByRole("textbox");
    expect(textarea.className).toMatch(/viewOnly/);
  });

  it("sets the correct number of rows", () => {
    render(<TextAreaField {...baseProps} rows={6} />);
    expect(screen.getByRole("textbox")).toHaveAttribute("rows", "6");
  });
});
