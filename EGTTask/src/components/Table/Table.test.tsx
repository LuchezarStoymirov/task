import { render, screen, fireEvent } from "@testing-library/react";
import Table from "./Table";
import type { Task } from "../../types/Task";
import type { User } from "../../types/User";

const mockUsers: User[] = [
  { id: 1, name: "Alice", email: "", username: "" },
  { id: 2, name: "Bob", email: "", username: "" },
];

const mockTasks: Task[] = Array.from({ length: 15 }, (_, i) => ({
  id: i + 1,
  title: `Task ${i + 1}`,
  completed: i % 2 === 0,
  userId: (i % 2) + 1,
}));

describe("Table", () => {
  const baseProps = {
    tasks: mockTasks,
    users: mockUsers,
    currentPage: 1,
    pageSize: 10,
    onPageChange: jest.fn(),
    onToggleStatus: jest.fn(),
  };

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("renders paginated tasks (first 10)", () => {
    render(<Table {...baseProps} />);
    expect(screen.getByText("Task 1")).toBeInTheDocument();
    expect(screen.getByText("Task 10")).toBeInTheDocument();
    expect(screen.queryByText("Task 11")).not.toBeInTheDocument();
  });

  it("displays correct user name for each task", () => {
    render(<Table {...baseProps} />);
    expect(screen.getAllByText("Alice").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Bob").length).toBeGreaterThan(0);
  });

  it("displays check icon for completed tasks and X icon for others", () => {
    render(<Table {...baseProps} />);
    const checkIcons = screen.getAllByAltText("Completed");
    const xIcons = screen.getAllByAltText("Not Completed");
    expect(checkIcons.length).toBeGreaterThan(0);
    expect(xIcons.length).toBeGreaterThan(0);
  });

  it("calls onToggleStatus when status cell is clicked", () => {
    render(<Table {...baseProps} />);
    const statusCell = screen.getAllByRole("img")[0].closest("td")!;
    fireEvent.click(statusCell);
    expect(baseProps.onToggleStatus).toHaveBeenCalled();
  });

  it("renders pagination buttons and disables current page", () => {
    render(<Table {...baseProps} />);
    const page1Button = screen.getByRole("button", { name: "1" });
    const page2Button = screen.getByRole("button", { name: "2" });

    expect(page1Button).toBeDisabled();
    expect(page2Button).not.toBeDisabled();
  });

  it("calls onPageChange when pagination button is clicked", () => {
    render(<Table {...baseProps} />);
    const page2Button = screen.getByRole("button", { name: "2" });
    fireEvent.click(page2Button);
    expect(baseProps.onPageChange).toHaveBeenCalledWith(2);
  });
});
