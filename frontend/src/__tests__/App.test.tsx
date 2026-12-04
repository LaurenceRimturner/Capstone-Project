import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, useLocation } from "react-router";
import App from "../App";
import { authClient } from "../auth-client";

// Replace the real auth client, so no server is needed
vi.mock("../auth-client", () => ({
  authClient: {
    useSession: vi.fn(),
    signIn: { social: vi.fn() },
    signOut: vi.fn(),
  },
}));

// Shows the current path, so tests can check redirects
function ShowPath() {
  return <p data-testid="path">{useLocation().pathname}</p>;
}

function renderApp(path: string) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
      <ShowPath />
    </MemoryRouter>,
  );
}

function setSession(session: { user: { id: string; name: string } } | null) {
  vi.mocked(authClient.useSession).mockReturnValue({
    data: session,
    isPending: false,
    error: null,
  } as never);
}

beforeEach(() => {
  vi.resetAllMocks();
});

test("signed out user on a diary route is redirected to the sign-in page", () => {
  setSession(null);
  renderApp("/entries");

  expect(screen.getByTestId("path")).toHaveTextContent("/signin");
  expect(
    screen.getByRole("button", { name: "Sign in with Google" }),
  ).toBeInTheDocument();
});

test("clicking the sign-in button starts the sign in and returns to the entry overview", async () => {
  setSession(null);
  renderApp("/signin");

  await userEvent.click(
    screen.getByRole("button", { name: "Sign in with Google" }),
  );

  expect(authClient.signIn.social).toHaveBeenCalledWith({
    provider: "google",
    callbackURL: "/entries",
  });
});

test("shows an alert and stays on the sign-in page when the provider returns an error", () => {
  setSession(null);
  renderApp("/signin?error=access_denied");

  expect(screen.getByRole("alert")).toHaveTextContent(
    "Sign in failed. Please try again.",
  );
  expect(screen.getByTestId("path")).toHaveTextContent("/signin");
});

test("signing out ends the session and redirects to the sign-in page", async () => {
  setSession({ user: { id: "user-a", name: "Test User" } });
  vi.mocked(authClient.signOut).mockResolvedValue({} as never);
  renderApp("/entries");

  await userEvent.click(screen.getByRole("button", { name: "Sign out" }));

  expect(authClient.signOut).toHaveBeenCalled();
  await waitFor(() =>
    expect(screen.getByTestId("path")).toHaveTextContent("/signin"),
  );
});
