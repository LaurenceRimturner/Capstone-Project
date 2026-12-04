import "./App.css";
import { authClient } from "./auth-client";

export default function App() {
  const {
    data: session,
    isPending,
    error: authClientError,
  } = authClient.useSession();

  function login() {
    authClient.signIn.social({ provider: "google", callbackURL: "/" });
  }
  function logout() {
    authClient.signOut();
  }

  if (isPending) {
    return (
      <main className="auth-screen">
        <p className="message">Is Loading...</p>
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
        <button className="login-button" onClick={login}>
          Login mit Google
        </button>
      </main>
    );
  }
  return (
    <main>
      <h1>Trans Diary</h1>
      <h3>Hello {session.user.name}</h3>
      <button className="login-button" onClick={logout}>
        logout
      </button>
    </main>
  );
}
