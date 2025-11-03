import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import UserCard from "./UserCard";
import type { User } from "../../types/User";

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

describe("UserCard", () => {
  const mockSetEditData = jest.fn();
  const mockToggleExpand = jest.fn();
  const mockHandleCancel = jest.fn();
  const mockHandleSubmit = jest.fn();

  const renderWithRouter = (
    props: Partial<React.ComponentProps<typeof UserCard>> = {}
  ) => {
    return render(
      <MemoryRouter>
        <UserCard
          user={mockUser}
          isExpanded={false}
          toggleExpand={mockToggleExpand}
          editData={mockUser}
          setEditData={mockSetEditData}
          handleCancel={mockHandleCancel}
          handleSubmit={mockHandleSubmit}
          isChanged={false}
          isValid={true}
          {...props}
        />
      </MemoryRouter>
    );
  };

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("renders collapsed user card by default", () => {
    renderWithRouter({ isExpanded: false });

    expect(screen.getByText("Leanne Graham")).toBeInTheDocument();
    expect(screen.queryByLabelText(/^Name/i)).not.toBeInTheDocument();
  });

  it("renders form fields when expanded", () => {
    renderWithRouter({ isExpanded: true });

    expect(screen.getByLabelText(/^Name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^Username/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^Email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^Phone/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^Website/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^Street/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^Suite/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^City/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^Company Name/i)).toBeInTheDocument();
  });

  it("calls toggleExpand when edit button is clicked", () => {
    renderWithRouter({ isExpanded: false });

    const editButton = screen.getByAltText(/edit/i);
    fireEvent.click(editButton);

    expect(mockToggleExpand).toHaveBeenCalled();
  });

  it("calls handleCancel when Cancel button is clicked", () => {
    renderWithRouter({ isExpanded: true, isChanged: true });

    const cancelButtons = screen.getAllByRole("button", { name: /cancel/i });
    const formCancelButton = cancelButtons.find(
      (btn) =>
        btn instanceof HTMLButtonElement &&
        btn.textContent?.toLowerCase() === "cancel"
    );

    expect(formCancelButton).toBeDefined();
    if (formCancelButton) {
      fireEvent.click(formCancelButton);
    }

    expect(mockHandleCancel).toHaveBeenCalled();
  });

  it("calls handleSubmit when Submit button is clicked and form is valid", () => {
    renderWithRouter({ isExpanded: true, isChanged: true, isValid: true });

    const submitButton = screen.getByRole("button", { name: /submit/i });
    fireEvent.click(submitButton);
    expect(mockHandleSubmit).toHaveBeenCalled();
  });

  it("does not call handleSubmit if form is invalid", () => {
    renderWithRouter({ isExpanded: true, isChanged: true, isValid: false });

    const submitButton = screen.getByRole("button", { name: /submit/i });
    fireEvent.click(submitButton);
    expect(mockHandleSubmit).not.toHaveBeenCalled();
  });
});
