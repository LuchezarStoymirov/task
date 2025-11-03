import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import configureMockStore from "redux-mock-store";
import { thunk } from "redux-thunk";

const mockedNavigate = jest.fn();
jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockedNavigate,
}));

import NavBar from "./NavBar";
import { fetchUsers } from "../../app/features/users/usersSlice";

jest.mock("../../app/features/users/usersSlice", () => ({
  ...jest.requireActual("../../app/features/users/usersSlice"),
  fetchUsers: jest.fn(() => ({ type: "users/fetchUsers" })),
}));

const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);

function renderWithProviders(
  ui: React.ReactNode,
  initialPath = "/",
  state = {
    users: {
      users: [
        { id: 1, name: "Alice" },
        { id: 2, name: "Bob" },
      ],
      status: "succeeded",
      error: null,
    },
  }
) {
  const store = mockStore(state);

  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[initialPath]}>
        <Routes>
          <Route path="*" element={ui} />
        </Routes>
      </MemoryRouter>
    </Provider>
  );
}

describe("NavBar", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("always renders Home link", () => {
    renderWithProviders(<NavBar />, "/users");
    expect(screen.getByText("Home")).toBeInTheDocument();
  });

  it("renders breadcrumbs with user names for numeric IDs", () => {
    renderWithProviders(<NavBar />, "/users/1/posts");
    expect(screen.getByText("Alice")).toBeInTheDocument();
  });

  it("renders raw crumb text for non-numeric paths", () => {
    renderWithProviders(<NavBar />, "/about");
    expect(screen.getByText("about")).toBeInTheDocument();
  });

  it("hides Tasks button on /tasks page", () => {
    renderWithProviders(<NavBar />, "/tasks");
    expect(
      screen.queryByRole("button", { name: "Tasks" })
    ).not.toBeInTheDocument();
  });

  it("shows Tasks button when not on /tasks", () => {
    renderWithProviders(<NavBar />, "/users");
    expect(screen.getByRole("button", { name: "Tasks" })).toBeInTheDocument();
  });

  it("dispatches fetchUsers if users list is empty", () => {
    const store = mockStore({
      users: {
        users: [],
        status: "idle",
        error: null,
      },
    });

    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={["/users/1"]}>
          <Routes>
            <Route path="*" element={<NavBar />} />
          </Routes>
        </MemoryRouter>
      </Provider>
    );

    expect(fetchUsers).toHaveBeenCalled();
  });

  it("does not dispatch fetchUsers if users already exist", () => {
    renderWithProviders(<NavBar />, "/users");
    expect(fetchUsers).not.toHaveBeenCalled();
  });

  it("navigates to /tasks when button is clicked", () => {
    renderWithProviders(<NavBar />, "/users");
    const button = screen.getByRole("button", { name: "Tasks" });
    fireEvent.click(button);
    expect(mockedNavigate).toHaveBeenCalledWith("/tasks");
  });
});
