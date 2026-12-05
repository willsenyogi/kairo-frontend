import { useState, type FormEvent } from "react";
import type { AccountAddress, AccountOrder, User } from "../../types";
import type { AccountAddressInput } from "../../types";
import { LocationPicker } from "../../components/LocationPicker";
import type { LocationSelection } from "../../api/masterLocations";
import { Icon } from "../../components/Icon";
import { formatAccountDate } from "./accountUtils";

type ProfilePageProps = {
  addresses: AccountAddress[];
  addressNotice: string;
  orders: AccountOrder[];
  onDeleteAddress: (id: number) => void;
  onSaveAddress: (address: AccountAddressInput) => void;
  user: User;
};

const emptyLocation: LocationSelection = {
  provinceId: null,
  provinceName: "",
  cityId: null,
  cityName: "",
  districtId: null,
  districtName: "",
  subdistrictId: null,
  subdistrictName: "",
  postalCode: "",
};

export function ProfilePage({
  addresses,
  addressNotice,
  orders,
  onDeleteAddress,
  onSaveAddress,
  user,
}: ProfilePageProps) {
  const [addressForm, setAddressForm] = useState<{
    id?: number;
    label: string;
    street: string;
    location: LocationSelection;
  } | null>(null);
  const [addressError, setAddressError] = useState("");
  const [addressMessage, setAddressMessage] = useState("");

  const role = String(user.role ?? "1").toLowerCase();
  const accountType =
    role === "2" || role === "seller"
      ? "Seller"
      : role === "3" || role === "admin"
        ? "Admin"
        : "Buyer";

  return (
    <section className="account-section">
      <div className="account-section-heading">
        <div>
          <span className="section-kicker">YOUR DETAILS</span>
          <h2>Profile</h2>
        </div>
      </div>

      <article className="account-profile-card">
        {user.avatarUrl ? (
          <img className="account-profile-avatar" src={user.avatarUrl} alt="" />
        ) : (
          <span className="account-profile-avatar">{user.name.slice(0, 1).toUpperCase()}</span>
        )}
        <div>
          <small>BUYER / ACCOUNT NAME</small>
          <h3>{user.name}</h3>
          <p>{user.email}</p>
        </div>
        <Icon name="user" size={24} />
      </article>

      {user.seller?.shopName && (
        <article className="account-shop-name-card">
          <div>
            <span className="section-kicker">PUBLIC SHOP NAME</span>
            <h3>{user.seller.shopName}</h3>
          </div>
          <p>
            Your buyer/account name is <b>{user.name}</b>. Your shop is displayed to customers as{" "}
            <b>{user.seller.shopName}</b>.
          </p>
        </article>
      )}

      <div className="account-profile-facts">
        <article>
          <span>ACCOUNT TYPE</span>
          <b>{accountType}</b>
        </article>
        <article>
          <span>MEMBER SINCE</span>
          <b>{user.createdAt ? formatAccountDate(user.createdAt) : "KAIRO member"}</b>
        </article>
        <article>
          <span>ORDERS</span>
          <b>{orders.length.toString().padStart(2, "0")}</b>
        </article>
      </div>

      <div className="account-subsection-heading">
        <div>
          <span className="section-kicker">DELIVERY DETAILS</span>
          <h3>Saved addresses</h3>
        </div>
        <button
          className="account-secondary-button"
          onClick={() => {
            setAddressForm({ label: "", street: "", location: emptyLocation });
            setAddressError("");
            setAddressMessage("");
          }}
        >
          Add address
        </button>
      </div>
      {addressForm && (
        <form
          className="account-address-form"
          onSubmit={(event: FormEvent<HTMLFormElement>) => {
            event.preventDefault();
            setAddressError("");
            setAddressMessage("");

            const { location } = addressForm;
            if (
              location.cityId === null ||
              location.districtId === null ||
              location.subdistrictId === null ||
              !location.postalCode
            ) {
              setAddressError("Select a complete address from the location lists.");
              return;
            }

            onSaveAddress({
              ...(addressForm.id !== undefined ? { id: addressForm.id } : {}),
              label: addressForm.label.trim(),
              street: addressForm.street.trim(),
              cityId: location.cityId,
              cityName: location.cityName,
              zipCode: location.postalCode,
              ...(location.provinceId !== null ? { provinceId: location.provinceId } : {}),
              provinceName: location.provinceName,
              ...(location.districtId !== null ? { districtId: location.districtId } : {}),
              districtName: location.districtName,
              ...(location.subdistrictId !== null ? { subdistrictId: location.subdistrictId } : {}),
              subdistrictName: location.subdistrictName,
            });
            setAddressMessage(
              addressForm.id === undefined
                ? "Address added to this browser preview."
                : "Address updated in this browser preview.",
            );
            setAddressForm(null);
          }}
        >
          <div className="account-address-form-heading">
            <b>{addressForm.id === undefined ? "Add an address" : "Edit address"}</b>
            <button
              type="button"
              className="account-address-cancel"
              onClick={() => setAddressForm(null)}
            >
              Cancel
            </button>
          </div>
          <div className="account-address-fields">
            <label>
              ADDRESS LABEL
              <input
                value={addressForm.label}
                onChange={(event) =>
                  setAddressForm((current) =>
                    current ? { ...current, label: event.target.value } : current,
                  )
                }
                required
                maxLength={60}
                placeholder="Home, work..."
              />
            </label>
            <label>
              STREET ADDRESS
              <input
                value={addressForm.street}
                onChange={(event) =>
                  setAddressForm((current) =>
                    current ? { ...current, street: event.target.value } : current,
                  )
                }
                required
                maxLength={250}
                placeholder="Street, building, unit"
              />
            </label>
          </div>
          <LocationPicker
            depth="postal"
            required
            value={addressForm.location}
            onChange={(location) =>
              setAddressForm((current) => (current ? { ...current, location } : current))
            }
          />
          {addressError && (
            <p className="account-address-error" role="alert">
              {addressError}
            </p>
          )}
          <div className="account-address-form-actions">
            <button className="primary-btn" type="submit">
              {addressForm.id === undefined ? "Save address" : "Update address"}
            </button>
          </div>
        </form>
      )}
      {addresses.length ? (
        <div className="account-address-grid">
          {addresses.map((address) => (
            <article className="account-address-card" key={address.id}>
              <span className="account-address-icon">
                <Icon name="arrow" size={16} />
              </span>
              <div>
                <b>{address.label}</b>
                <p>
                  {address.street}
                  <br />
                  {address.subdistrictName && `${address.subdistrictName}, `}
                  {address.districtName && `${address.districtName}, `}
                  {address.cityName} {address.zipCode}
                  {address.provinceName && (
                    <>
                      <br />
                      {address.provinceName}
                    </>
                  )}
                </p>
              </div>
              {address.id === addresses[0].id && <small>PRIMARY</small>}
              <div className="account-address-actions">
                <button
                  type="button"
                  onClick={() => {
                    setAddressForm({
                      id: address.id,
                      label: address.label,
                      street: address.street,
                      location: {
                        provinceId: address.provinceId ?? null,
                        provinceName: address.provinceName ?? "",
                        cityId: address.cityId,
                        cityName: address.cityName,
                        districtId: address.districtId ?? null,
                        districtName: address.districtName ?? "",
                        subdistrictId: address.subdistrictId ?? null,
                        subdistrictName: address.subdistrictName ?? "",
                        postalCode: address.zipCode,
                      },
                    });
                    setAddressError("");
                    setAddressMessage("");
                  }}
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onDeleteAddress(address.id);
                    setAddressMessage("Address removed from this browser preview.");
                    if (addressForm?.id === address.id) setAddressForm(null);
                  }}
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="account-empty-state">
          <p>No saved addresses yet. Add one in account settings.</p>
        </div>
      )}
      {addressMessage && (
        <p className="account-address-message" role="status">
          {addressMessage}
        </p>
      )}
      {addressNotice && (
        <p className="account-address-error" role="alert">
          {addressNotice}
        </p>
      )}
      <p className="account-model-caption">
        Address forms use backend master location data. Saved address changes are preview-only until
        address write endpoints are available.
      </p>
    </section>
  );
}
