import { render, screen, fireEvent } from "@testing-library/react";
import SelectField from "./SelectField";

describe("SelectField", () => {
  const baseProps = {
    label: "Status",
    value: "open",
    onChange: jest.fn(),
    options: [
      { label: "Open", value: "open" },
      { label: "Closed", value: "closed" },
    ],
    fieldKey: "status",
    showError: false,
  };

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("renders the label", () => {
    render(<SelectField {...baseProps} />);
    expect(screen.getByText("Status")).toBeInTheDocument();
  });

  it("shows the required asterisk if required is true", () => {
    render(<SelectField {...baseProps} required />);
    expect(screen.getByText(/Status.*\*/)).toBeInTheDocument();
  });

  it("renders all select options", () => {
    render(<SelectField {...baseProps} />);
    expect(screen.getByRole("option", { name: "Open" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Closed" })).toBeInTheDocument();
  });

  it("calls onChange when a new option is selected", () => {
    render(<SelectField {...baseProps} />);
    fireEvent.change(screen.getByRole("combobox"), {
      target: { value: "closed" },
    });
    expect(baseProps.onChange).toHaveBeenCalledWith("closed");
  });

  it("disables the select when type is 'view'", () => {
    render(<SelectField {...baseProps} type="view" />);
    const select = screen.getByRole("combobox");
    expect(select).toBeDisabled();
  });

  it("applies the invalid class when showError is true", () => {
    render(<SelectField {...baseProps} showError />);
    const select = screen.getByRole("combobox");
    expect(select.className).toMatch(/invalid/);
  });

  it("displays the error message when showError is true", () => {
    render(<SelectField {...baseProps} showError />);
    expect(screen.getByText("This field is required")).toBeInTheDocument();
  });

  it("applies viewOnly class when type is 'view'", () => {
    render(<SelectField {...baseProps} type="view" />);
    const select = screen.getByRole("combobox");
    expect(select.className).toMatch(/viewOnly/);
  });
});
