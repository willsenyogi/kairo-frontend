import { useEffect, useState, type FormEvent } from "react";
import type { User } from "../../types";

type SettingsPageProps = {
  onSaveProfile: (name: string, email: string) => void;
  user: User;
};

export function SettingsPage({ onSaveProfile, user }: SettingsPageProps) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    setName(user.name);
    setEmail(user.email);
  }, [user.name, user.email]);

  function saveSettings(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setError("");

    try {
      onSaveProfile(name.trim(), email.trim());
      setMessage("Account details saved in this browser preview.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to save account details.");
    }
  }

  return (
    <section className="account-section">
      <div className="account-section-heading">
        <div>
          <span className="section-kicker">ACCOUNT PREFERENCES</span>
          <h2>Settings</h2>
        </div>
      </div>

      <form className="account-settings-card" onSubmit={saveSettings}>
        <div className="account-subsection-heading">
          <div>
            <span className="section-kicker">PERSONAL INFORMATION</span>
            <h3>Account details</h3>
          </div>
        </div>
        <div className="account-settings-fields">
          <label>
            BUYER / ACCOUNT NAME
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
              minLength={3}
              maxLength={100}
            />
          </label>
          <label>
            EMAIL ADDRESS
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              maxLength={100}
            />
          </label>
        </div>
        {error && (
          <p className="seller-form-error" role="alert">
            {error}
          </p>
        )}
        {message && (
          <p className="seller-form-message" role="status">
            {message}
          </p>
        )}
        <div className="account-settings-actions">
          <button className="primary-btn" type="submit">
            Save account details
          </button>
        </div>
      </form>

      <section className="account-security-card">
        <span className="section-kicker">SIGN-IN &amp; SECURITY</span>
        <h3>Password stays private.</h3>
        <p>
          KAIRO never displays or stores your password in this page. Password changes will be
          available once the backend account settings endpoint is added.
        </p>
      </section>
      <p className="account-model-caption">
        The backend User model currently exposes name, email, role, and avatar URL. These edits are
        stored in this browser only and do not update the backend.
      </p>
    </section>
  );
}
