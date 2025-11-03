import { render, screen, fireEvent } from "@testing-library/react";
import UserPost from "./UserPost";
import type { Post } from "../../types/User";

const mockPost: Post = {
  id: 1,
  userId: 1,
  title: "Mock Title",
  body: "Mock post body content.",
};

describe("UserPost", () => {
  let onChange: jest.Mock;
  let onSave: jest.Mock;
  let onDelete: jest.Mock;

  beforeEach(() => {
    onChange = jest.fn();
    onSave = jest.fn();
    onDelete = jest.fn();

    render(
      <UserPost
        post={mockPost}
        onChange={onChange}
        onSave={onSave}
        onDelete={onDelete}
      />
    );
  });

  it("renders post title and body when not editing", () => {
    expect(screen.getByText("Mock Title")).toBeInTheDocument();
    expect(screen.getByText("Mock post body content.")).toBeInTheDocument();
  });

  it("enters edit mode and allows editing", () => {
    fireEvent.click(screen.getByRole("button"));

    const titleInput = screen.getByLabelText(/Title/i);
    const bodyInput = screen.getByLabelText(/Body/i);

    fireEvent.change(titleInput, { target: { value: "New Title" } });
    fireEvent.change(bodyInput, { target: { value: "New Body" } });

    expect(onChange).toHaveBeenCalledWith(1, "title", "New Title");
    expect(onChange).toHaveBeenCalledWith(1, "body", "New Body");
  });

  it("calls onDelete when Delete is clicked", () => {
    fireEvent.click(screen.getByRole("button"));
    fireEvent.click(screen.getByRole("button", { name: "Delete" }));
    expect(onDelete).toHaveBeenCalledWith(1);
  });

  it("keeps editing mode when Cancel is clicked and resets values", () => {
    fireEvent.click(screen.getByRole("button"));

    const titleInput = screen.getByLabelText(/Title/i);
    const bodyInput = screen.getByLabelText(/Body/i);

    fireEvent.change(titleInput, { target: { value: "Temp Title" } });
    fireEvent.change(bodyInput, { target: { value: "Temp Body" } });

    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));

    expect(screen.getByLabelText(/Title/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Body/i)).toBeInTheDocument();

    expect(screen.getByLabelText(/Title/i)).toHaveValue("Mock Title");
    expect(screen.getByLabelText(/Body/i)).toHaveValue(
      "Mock post body content."
    );
  });
});
