import "./App.css";
import { authClient } from "./auth-client";

export default function App() {
  const {
    data: session,
    isPending,
    error: authClientError,
  } = authClient.useSession();

  // The provider sends us back with ?error=... when sign in is cancelled or fails
  const signInFailed = new URLSearchParams(window.location.search).has("error");

  function login() {
    authClient.signIn.social({ provider: "google", callbackURL: "/" });
  }
  function logout() {
    authClient.signOut();
  }

  if (isPending) {
    return (
      <main className="auth-screen">
        <p className="message">Loading...</p>
      </main>
    );
  }
  if (authClientError) {
    return (
      <main className="auth-screen">
        <p className="message message--error">Couldn't connect.</p>
      </main>
    );
  }
  if (!session) {
    return (
      <main className="auth-screen">
        <h1>Trans Diary</h1>
        {signInFailed && (
          <p role="alert" className="message message--error">
            Sign in failed. Please try again.
          </p>
        )}
        <button className="login-button" onClick={login}>
          Sign in with Google
        </button>
      </main>
    );
  }
  return (
    <main>
      <h1>Trans Diary</h1>
      <h3>Hello {session.user.name}</h3>
      <button className="login-button" onClick={logout}>
        Sign out
      </button>
    </main>
  );
}
