import { render, screen, fireEvent } from "@testing-library/react";
import UserContainer from "./UserContainer";
import type { User } from "../../types/User";

jest.mock("../../helpers/getInitials", () => ({
  __esModule: true,
  default: () => "JD",
}));

jest.mock("../../helpers/getColorForUser", () => ({
  __esModule: true,
  default: () => "#123456",
}));

const mockUser: User = {
  id: 1,
  name: "Leanne Graham",
  username: "Bret",
  email: "Sincere@april.biz",
  phone: "1-770-736-8031 x56442",
  website: "hildegard.org",
  address: {
    street: "Kulas Light",
    suite: "Apt. 556",
    city: "Gwenborough",
  },
  company: {
    name: "Romaguera-Crona",
  },
};

describe("UserContainer", () => {
  const onSubmit = jest.fn();

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("renders user icon and initials", () => {
    render(<UserContainer editUser={mockUser} onSubmit={onSubmit} />);
    expect(screen.getByText("JD")).toBeInTheDocument();
  });

  it("renders all fields in view mode by default", () => {
    render(<UserContainer editUser={mockUser} onSubmit={onSubmit} />);
    expect(screen.getByDisplayValue("Bret")).toHaveAttribute("readOnly");
    expect(screen.queryByText("Submit")).not.toBeInTheDocument();
  });

  it("switches to edit mode when EditButton is clicked", () => {
    render(<UserContainer editUser={mockUser} onSubmit={onSubmit} />);
    fireEvent.click(screen.getByAltText("Edit"));
    expect(screen.getByRole("button", { name: "Submit" })).toBeInTheDocument();
  });

  it("updates nested field value correctly", () => {
    render(<UserContainer editUser={mockUser} onSubmit={onSubmit} />);
    fireEvent.click(screen.getByAltText("Edit"));

    const cityInput = screen.getByLabelText(/City/i);
    fireEvent.change(cityInput, { target: { value: "Gotham" } });

    expect(cityInput).toHaveValue("Gotham");
  });

  it("disables Submit if form is not changed", () => {
    render(<UserContainer editUser={mockUser} onSubmit={onSubmit} />);
    fireEvent.click(screen.getByAltText("Edit"));
    const submit = screen.getByRole("button", { name: "Submit" });
    expect(submit).toBeDisabled();
  });

  it("enables Submit if form is changed and valid", () => {
    render(<UserContainer editUser={mockUser} onSubmit={onSubmit} />);
    fireEvent.click(screen.getByAltText("Edit"));

    fireEvent.change(screen.getByLabelText(/City/i), {
      target: { value: "Gotham" },
    });

    const submit = screen.getByRole("button", { name: "Submit" });
    expect(submit).not.toBeDisabled();
  });

  it("calls onSubmit and exits edit mode on Submit", () => {
    render(<UserContainer editUser={mockUser} onSubmit={onSubmit} />);
    fireEvent.click(screen.getByAltText("Edit"));

    fireEvent.change(screen.getByLabelText(/City/i), {
      target: { value: "Gotham" },
    });

    fireEvent.click(screen.getByRole("button", { name: "Submit" }));
    expect(onSubmit).toHaveBeenCalled();
    expect(
      screen.queryByRole("button", { name: "Submit" })
    ).not.toBeInTheDocument();
  });

  it("resets edits on Cancel", () => {
    render(<UserContainer editUser={mockUser} onSubmit={onSubmit} />);
    fireEvent.click(screen.getByAltText("Edit"));

    fireEvent.change(screen.getByLabelText(/City/i), {
      target: { value: "Gotham" },
    });

    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(screen.getByLabelText(/City/i)).toHaveValue("Gwenborough");
  });
});
