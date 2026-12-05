import { useState, type FormEvent } from "react";
import type { AuthMode, User } from "../types";
import { Icon } from "./Icon";

const apiBaseUrl = import.meta.env.VITE_API_URL?.replace(/\/+$/, "");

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
    const endpoint =
      mode === "register"
        ? `${apiBaseUrl}/auth/users/new-user/register`
        : `${apiBaseUrl}/auth/users/login/validate-creds`;

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          mode === "register"
            ? { name: payload.name, email: payload.email, password: payload.password }
            : { email: payload.email, password: payload.password },
        ),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(result.message || result.error || "We couldn’t complete that request.");
      }
      const returned = result.user || result.data || result;
      const role = returned.role ?? returned.Role;
      const sellerData = returned.seller ?? returned.Seller;
      const id = returned.id ?? returned.ID;
      const avatarUrl = returned.avatarUrl ?? returned.AvatarURL;
      const createdAt = returned.createdAt ?? returned.CreatedAt;
      const seller =
        sellerData && typeof sellerData === "object"
          ? {
              id: sellerData.id ?? sellerData.ID,
              shopName: sellerData.shopName ?? sellerData.ShopName,
              description: sellerData.description ?? sellerData.Description,
              shipsFrom: sellerData.shipsFrom ?? sellerData.ShipsFrom,
              reviewsCount: sellerData.reviewsCount ?? sellerData.ReviewsCount,
              rating: sellerData.rating ?? sellerData.Rating,
              salesCount: sellerData.salesCount ?? sellerData.SalesCount,
            }
          : sellerData;
      onSuccess({
        name: returned.name || returned.Name || payload.name || payload.email.split("@")[0],
        email: returned.email || returned.Email || payload.email,
        ...(typeof id === "number" ? { id } : {}),
        ...(typeof avatarUrl === "string" ? { avatarUrl } : {}),
        ...(typeof createdAt === "string" ? { createdAt } : {}),
        ...(role !== undefined ? { role } : {}),
        ...(seller !== undefined ? { seller } : {}),
      });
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
