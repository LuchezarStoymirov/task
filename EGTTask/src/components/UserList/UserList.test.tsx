import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { MemoryRouter } from "react-router-dom";
import userReducer, {
  fetchUsers,
  updateUserOnServer,
} from "../../app/features/users/usersSlice";
import UserList from "./UserList";
import type { User } from "../../types/User";

jest.mock("../../app/features/users/usersSlice", () => ({
  __esModule: true,
  ...jest.requireActual("../../app/features/users/usersSlice"),
  fetchUsers: jest.fn(() => ({ type: "users/fetchUsers" })),
  updateUserOnServer: jest.fn(() => ({ type: "users/updateUserOnServer" })),
}));

const makeStore = (users: User[], status = "succeeded") =>
  configureStore({
    reducer: {
      users: userReducer,
    },
    preloadedState: {
      users: {
        users,
        status,
        error: null,
      },
    },
  });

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

describe("UserList", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  const renderWithProviders = (store: ReturnType<typeof makeStore>) =>
    render(
      <Provider store={store}>
        <MemoryRouter>
          <UserList />
        </MemoryRouter>
      </Provider>
    );

  it("dispatches fetchUsers on mount", () => {
    const store = makeStore([]);
    renderWithProviders(store);
    expect(fetchUsers).toHaveBeenCalled();
  });

  it("shows spinner when status is loading", () => {
    const store = makeStore([], "loading");
    renderWithProviders(store);
    expect(screen.getByTestId("spinner")).toBeInTheDocument();
  });

  it("renders a list of users", () => {
    const store = makeStore([mockUser]);
    renderWithProviders(store);
    expect(screen.getByText("Leanne Graham")).toBeInTheDocument();
  });

  it("expands a user when EditButton is clicked", () => {
    const store = makeStore([mockUser]);
    renderWithProviders(store);

    fireEvent.click(screen.getByAltText(/Edit/i));

    expect(screen.getByLabelText(/Username/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Submit/i })).toBeInTheDocument();
  });

  it("calls updateUserOnServer when Submit is clicked", () => {
    const store = makeStore([mockUser]);
    renderWithProviders(store);

    fireEvent.click(screen.getByAltText(/Edit/i));

    const cityInput = screen.getByLabelText(/City/i);
    fireEvent.change(cityInput, { target: { value: "New City" } });

    const submit = screen.getByRole("button", { name: /Submit/i });
    fireEvent.click(submit);

    expect(updateUserOnServer).toHaveBeenCalled();
  });

  it("does not submit if form is invalid", () => {
    const store = makeStore([mockUser]);
    renderWithProviders(store);

    fireEvent.click(screen.getByAltText(/Edit/i));

    fireEvent.change(screen.getByLabelText(/Username/i), {
      target: { value: "" },
    });

    const submit = screen.getByRole("button", { name: /Submit/i });
    expect(submit).toBeDisabled();
  });
});
