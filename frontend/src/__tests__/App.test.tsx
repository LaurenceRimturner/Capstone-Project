import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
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

function setSession(session: { user: { id: string; name: string } } | null) {
  vi.mocked(authClient.useSession).mockReturnValue({
    data: session,
    isPending: false,
    error: null,
  } as never);
}

beforeEach(() => {
  vi.resetAllMocks();
  window.history.pushState({}, "", "/");
});

test("signed out user only sees the sign-in page", () => {
  setSession(null);
  render(<App />);

  expect(
    screen.getByRole("button", { name: "Sign in with Google" }),
  ).toBeInTheDocument();
  expect(
    screen.queryByRole("button", { name: "Sign out" }),
  ).not.toBeInTheDocument();
});

test("clicking the sign-in button starts the sign in and returns to the app", async () => {
  setSession(null);
  render(<App />);

  await userEvent.click(
    screen.getByRole("button", { name: "Sign in with Google" }),
  );

  expect(authClient.signIn.social).toHaveBeenCalledWith({
    provider: "google",
    callbackURL: "/",
  });
});

test("shows an alert and stays on the sign-in page when the provider returns an error", () => {
  setSession(null);
  window.history.pushState({}, "", "/?error=access_denied");
  render(<App />);

  expect(screen.getByRole("alert")).toHaveTextContent(
    "Sign in failed. Please try again.",
  );
  expect(
    screen.getByRole("button", { name: "Sign in with Google" }),
  ).toBeInTheDocument();
});

test("signed in user can sign out", async () => {
  setSession({ user: { id: "user-a", name: "Test User" } });
  vi.mocked(authClient.signOut).mockResolvedValue({} as never);
  render(<App />);

  await userEvent.click(screen.getByRole("button", { name: "Sign out" }));

  expect(authClient.signOut).toHaveBeenCalled();
});
