import { useEffect, useState, type FormEvent } from "react";
import type { User } from "../../types";
import { Icon } from "../../components/Icon";
import { LocationPicker } from "../../components/LocationPicker";
import type { LocationSelection } from "../../api/masterLocations";

type SellerDraft = {
  shopName: string;
  description: string;
  shipsFrom: string;
  shipsFromProvinceId: number | null;
  shipsFromCityId: number | null;
};

type SellerOnboardingProps = {
  onBackToStore: () => void;
  onOpenSignIn: () => void;
  user: User | null;
};

const draftStorageKey = "kairo-seller-onboarding-draft";

export function SellerOnboardingPage({ onBackToStore, onOpenSignIn, user }: SellerOnboardingProps) {
  const [draft, setDraft] = useState<SellerDraft>({
    shopName: "",
    description: "",
    shipsFrom: "",
    shipsFromProvinceId: null,
    shipsFromCityId: null,
  });
  const [message, setMessage] = useState("");
  const [storageError, setStorageError] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(draftStorageKey);
      if (!saved) return;

      const parsed: unknown = JSON.parse(saved);
      if (
        typeof parsed !== "object" ||
        parsed === null ||
        !("description" in parsed) ||
        !("shipsFrom" in parsed) ||
        typeof parsed.description !== "string" ||
        typeof parsed.shipsFrom !== "string"
      ) {
        throw new Error("Saved seller draft has an invalid format.");
      }

      const shopName = "shopName" in parsed ? parsed.shopName : "";
      if (typeof shopName !== "string") {
        throw new Error("Saved seller draft has an invalid shop name.");
      }

      const provinceId = "shipsFromProvinceId" in parsed ? parsed.shipsFromProvinceId : null;
      const cityId = "shipsFromCityId" in parsed ? parsed.shipsFromCityId : null;
      if (
        (provinceId !== null && typeof provinceId !== "number") ||
        (cityId !== null && typeof cityId !== "number")
      ) {
        throw new Error("Saved seller draft has invalid location data.");
      }

      setDraft({
        shopName,
        description: parsed.description,
        shipsFrom: parsed.shipsFrom,
        shipsFromProvinceId: provinceId,
        shipsFromCityId: cityId,
      });
      setMessage("Your saved draft has been restored.");
    } catch (error) {
      console.error("Unable to load seller onboarding draft.", error);
      setStorageError("We couldn't read your saved draft. You can still start a new one.");
    }
  }, []);

  function saveDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setStorageError("");

    try {
      localStorage.setItem(draftStorageKey, JSON.stringify(draft));
      setMessage(
        "Draft saved on this device. Seller onboarding is not connected to the backend yet, so nothing has been submitted.",
      );
    } catch (error) {
      console.error("Unable to save seller onboarding draft.", error);
      setStorageError("We couldn't save your draft in this browser. Please try again.");
    }
  }

  return (
    <section className="seller-page seller-onboarding">
      <button className="seller-back-link" onClick={onBackToStore}>
        <Icon name="arrow" size={16} /> Back to KAIRO
      </button>

      <div className="seller-page-hero">
        <div>
          <span className="section-kicker">THE KAIRO MAKER COMMUNITY</span>
          <h1>
            Good things
            <br />
            <em>find their people.</em>
          </h1>
          <p>
            Bring your thoughtfully made pieces to a community that cares about the story behind
            every object.
          </p>
        </div>
        <div className="seller-hero-stamp" aria-hidden="true">
          MADE
          <br />
          WITH
          <br />
          INTENTION
        </div>
      </div>

      <div className="seller-onboarding-grid">
        <form className="seller-form-card" onSubmit={saveDraft}>
          <div className="seller-form-heading">
            <span className="section-kicker">FIRST-TIME ONBOARDING</span>
            <h2>Start with your story.</h2>
            <p>These details shape your seller profile.</p>
          </div>

          <div className="seller-account-card">
            <span className="seller-account-mark">
              {user ? user.name.slice(0, 1).toUpperCase() : <Icon name="user" size={18} />}
            </span>
            <div>
              <b>{user ? user.name : "Connect your KAIRO account"}</b>
              <small>
                {user
                  ? `Buyer/account name · ${user.email}`
                  : "Sign in or create an account before activating your seller profile."}
              </small>
            </div>
            {!user && (
              <button type="button" className="seller-text-button" onClick={onOpenSignIn}>
                Sign in
              </button>
            )}
          </div>

          <label className="seller-field">
            SHOP NAME
            <input
              value={draft.shopName}
              onChange={(event) => {
                setDraft((current) => ({ ...current, shopName: event.target.value }));
                setMessage("");
              }}
              maxLength={100}
              required
              placeholder="e.g. Kairo Studio"
            />
            <small>This public name is separate from your personal buyer/account name.</small>
          </label>

          <label className="seller-field">
            YOUR SHOP STORY
            <textarea
              value={draft.description}
              onChange={(event) => {
                setDraft((current) => ({ ...current, description: event.target.value }));
                setMessage("");
              }}
              maxLength={1000}
              minLength={20}
              required
              placeholder="Tell shoppers what you make, how you make it, and what inspires your work."
            />
            <small>{draft.description.length}/1000 characters</small>
          </label>

          <div className="seller-field">
            <span>WHERE DO YOU SHIP FROM?</span>
            {draft.shipsFrom && draft.shipsFromCityId === null && (
              <small>
                Previous draft origin: {draft.shipsFrom}. Choose its location from the master data
                list to continue.
              </small>
            )}
            <LocationPicker
              depth="city"
              required
              value={{
                provinceId: draft.shipsFromProvinceId,
                provinceName: "",
                cityId: draft.shipsFromCityId,
                cityName: draft.shipsFromCityId === null ? "" : draft.shipsFrom,
                districtId: null,
                districtName: "",
                subdistrictId: null,
                subdistrictName: "",
                postalCode: "",
              }}
              onChange={(location: LocationSelection) => {
                setDraft((current) => ({
                  ...current,
                  shipsFrom: location.cityName,
                  shipsFromProvinceId: location.provinceId,
                  shipsFromCityId: location.cityId,
                }));
                setMessage("");
              }}
            />
            <small>The selected city is saved as the seller's shipping origin.</small>
          </div>

          {storageError && (
            <p className="seller-form-error" role="alert">
              {storageError}
            </p>
          )}
          {message && (
            <p className="seller-form-message" role="status">
              {message}
            </p>
          )}

          <button className="primary-btn full" type="submit">
            Save onboarding draft <Icon name="arrow" />
          </button>
          <p className="seller-form-footnote">
            Saving keeps a draft in this browser only. It does not create or activate a seller
            account.
          </p>
        </form>

        <aside className="seller-onboarding-aside">
          <span className="section-kicker">A THOUGHTFUL WAY TO SELL</span>
          <h2>From your workbench to someone’s everyday.</h2>
          <div className="seller-steps">
            <div>
              <span>01</span>
              <p>
                <b>Tell us about your work</b>
                <small>Share the story and point of view behind your shop.</small>
              </p>
            </div>
            <div>
              <span>02</span>
              <p>
                <b>Set your shipping origin</b>
                <small>Let customers know where their next favorite will come from.</small>
              </p>
            </div>
            <div>
              <span>03</span>
              <p>
                <b>Build your product shelf</b>
                <small>Prepare clear, considered listings for the KAIRO community.</small>
              </p>
            </div>
          </div>
          <div className="seller-model-note">
            <span>✦</span>
            <p>
              Your profile is designed around the seller model: a shop description and the city you
              ship from, selected from the backend location data.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
