import type { AccountAddress, AccountOrder, User } from "../../types";
import { Icon } from "../../components/Icon";
import { formatAccountDate } from "./accountUtils";

type ProfilePageProps = {
  addresses: AccountAddress[];
  orders: AccountOrder[];
  user: User;
};

export function ProfilePage({ addresses, orders, user }: ProfilePageProps) {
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
      </div>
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
                  {address.cityName} {address.zipCode}
                </p>
              </div>
              {address.id === addresses[0].id && <small>PRIMARY</small>}
            </article>
          ))}
        </div>
      ) : (
        <div className="account-empty-state">
          <p>No saved addresses yet. Add one in account settings.</p>
        </div>
      )}
      <p className="account-model-caption">
        Profile details follow the backend User and Address fields. Address changes are preview-only
        until account APIs are connected.
      </p>
    </section>
  );
}
