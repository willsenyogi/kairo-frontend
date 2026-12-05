import { useState, type FormEvent } from "react";
import type { AuthMode, User } from "../types";
import { authenticateUser } from "../api/auth";
import { Icon } from "./Icon";

type AuthModalProps = {
  mode: AuthMode;
  onClose: () => void;
  onSuccess: (user: User) => void;
  setMode: (mode: AuthMode) => void;
};

export function AuthModal({ mode, onClose, onSuccess, setMode }: AuthModalProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const data = new FormData(event.currentTarget);
    const payload = Object.fromEntries(data.entries()) as Record<string, string>;

    try {
      const user = await authenticateUser(mode, {
        email: payload.email,
        password: payload.password,
        ...(mode === "register" ? { name: payload.name } : {}),
      });
      onSuccess(user);
    } catch (caught) {
      setError(
        caught instanceof Error ? caught.message : "Network error. Is the local API running?",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="overlay" onMouseDown={onClose}>
      <div className="auth-modal" onMouseDown={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close sign-in">
          <Icon name="close" />
        </button>
        <div className="auth-art">
          <div className="auth-logo">
            KAIRO<small>カイロ</small>
          </div>
          <h3>
            Your next favorite
            <br />
            starts here.
          </h3>
          <div className="auth-doodle">✦　〰　✧</div>
          <p>
            Objects with character,
            <br />
            chosen with care.
          </p>
        </div>
        <div className="auth-form">
          <span className="section-kicker">
            {mode === "login" ? "WELCOME BACK" : "JOIN THE STORY"}
          </span>
          <h2>{mode === "login" ? "Sign in to KAIRO" : "Create your account"}</h2>
          <p>
            {mode === "login"
              ? "Pick up where you left off."
              : "Save favorites, follow orders, and find more to love."}
          </p>
          <div className="auth-tabs">
            <button
              className={mode === "login" ? "active" : ""}
              onClick={() => {
                setMode("login");
                setError("");
              }}
            >
              Login
            </button>
            <button
              className={mode === "register" ? "active" : ""}
              onClick={() => {
                setMode("register");
                setError("");
              }}
            >
              Create account
            </button>
          </div>
          <form onSubmit={submit}>
            {mode === "register" && (
              <label>
                Your Full Name
                <input name="name" required placeholder="How should we call you?" />
              </label>
            )}
            <label>
              Email address
              <input name="email" required type="email" placeholder="you@example.com" />
            </label>
            <label>
              Password
              <input
                name="password"
                required
                type="password"
                minLength={6}
                placeholder="At least 6 characters"
              />
            </label>
            {error && <div className="auth-error">{error}</div>}
            <button className="primary-btn full" disabled={loading}>
              {loading ? "Just a moment..." : mode === "login" ? "Sign in" : "Create account"}
              {!loading && <Icon name="arrow" />}
            </button>
          </form>
          <small className="auth-note">
            By continuing, you agree to KAIRO’s terms and privacy policy.
          </small>
        </div>
      </div>
    </div>
  );
}
