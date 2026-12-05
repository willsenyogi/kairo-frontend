import { useState, type FormEvent } from "react";
import type { SellerProfile, User } from "../../types";
import { Icon } from "../../components/Icon";

type SellerListingDraft = {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  description: string;
};

type SellerDashboardProps = {
  onBackToStore: () => void;
  user: User;
};

const categories = ["Lifestyle", "Apparel", "Tech", "Collectibles"];

function sellerStats(seller: SellerProfile | null | undefined) {
  return {
    sales: seller?.salesCount ?? 0,
    reviews: seller?.reviewsCount ?? 0,
    rating: seller?.rating ?? 0,
  };
}

export function SellerDashboardPage({ onBackToStore, user }: SellerDashboardProps) {
  const [listings, setListings] = useState<SellerListingDraft[]>([]);
  const [formOpen, setFormOpen] = useState(false);
  const [notice, setNotice] = useState("");

  const stats = sellerStats(user.seller);

  function addListing(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const listing: SellerListingDraft = {
      id: Date.now(),
      name: String(formData.get("name")),
      category: String(formData.get("category")),
      price: Number(formData.get("price")),
      stock: Number(formData.get("stock")),
      description: String(formData.get("description")),
    };

    setListings((current) => [listing, ...current]);
    setFormOpen(false);
    setNotice(
      "Product draft added to this preview. It has not been published or sent to the backend.",
    );
    event.currentTarget.reset();
  }

  return (
    <section className="seller-page seller-dashboard">
      <button className="seller-back-link" onClick={onBackToStore}>
        <Icon name="arrow" size={16} /> Back to KAIRO
      </button>

      <div className="seller-dashboard-heading">
        <div>
          <span className="section-kicker">YOUR SELLER STUDIO</span>
          <h1>
            Welcome to your
            <br />
            <em>corner of KAIRO.</em>
          </h1>
          <p>Manage your shop profile and prepare product listings for the community.</p>
        </div>
        <div className="seller-dashboard-mark">
          <span>会</span>
          <small>
            MAKER
            <br />
            STUDIO
          </small>
        </div>
      </div>

      <div className="seller-dashboard-meta">
        <div>
          <span className="seller-account-mark">{user.name.slice(0, 1).toUpperCase()}</span>
          <span>
            <small>SELLER ACCOUNT</small>
            <b>{user.name}</b>
          </span>
        </div>
        <span className="seller-status">
          <i /> Seller profile
        </span>
      </div>

      <div className="seller-stats-grid">
        <article>
          <span>PRODUCT DRAFTS</span>
          <b>{listings.length.toString().padStart(2, "0")}</b>
          <small>Prepared in this preview</small>
        </article>
        <article>
          <span>SALES</span>
          <b>{stats.sales}</b>
          <small>Seller account total</small>
        </article>
        <article>
          <span>SHOP RATING</span>
          <b>{stats.rating ? stats.rating.toFixed(1) : "—"}</b>
          <small>{stats.reviews} customer stories</small>
        </article>
      </div>

      <section className="seller-listings">
        <div className="seller-listings-heading">
          <div>
            <span className="section-kicker">YOUR PRODUCT SHELF</span>
            <h2>Listings</h2>
          </div>
          <button className="primary-btn" onClick={() => setFormOpen((open) => !open)}>
            {formOpen ? "Close form" : "Add a product"} <Icon name={formOpen ? "close" : "plus"} />
          </button>
        </div>

        <p className="seller-preview-notice">
          Seller and product APIs are not connected yet. Listings created here are temporary
          previews and are not published or saved to your account.
        </p>
        {notice && (
          <p className="seller-form-message" role="status">
            {notice}
          </p>
        )}

        {formOpen && (
          <form className="seller-listing-form" onSubmit={addListing}>
            <div className="seller-form-heading">
              <span className="section-kicker">NEW PRODUCT DRAFT</span>
              <h3>Give your piece a good introduction.</h3>
            </div>
            <div className="seller-listing-fields">
              <label className="seller-field">
                PRODUCT NAME
                <input
                  name="name"
                  required
                  maxLength={100}
                  placeholder="e.g. Hand-thrown tea cup"
                />
              </label>
              <label className="seller-field">
                CATEGORY
                <select name="category" required defaultValue={categories[0]}>
                  {categories.map((category) => (
                    <option key={category}>{category}</option>
                  ))}
                </select>
              </label>
              <label className="seller-field">
                PRICE (USD)
                <input
                  name="price"
                  type="number"
                  min="0.01"
                  step="0.01"
                  required
                  placeholder="48.00"
                />
              </label>
              <label className="seller-field">
                STOCK
                <input name="stock" type="number" min="0" step="1" required placeholder="12" />
              </label>
              <label className="seller-field seller-field-wide">
                DESCRIPTION
                <textarea
                  name="description"
                  required
                  maxLength={1000}
                  placeholder="What makes this piece worth keeping?"
                />
              </label>
            </div>
            <div className="seller-listing-actions">
              <button
                type="button"
                className="seller-text-button"
                onClick={() => setFormOpen(false)}
              >
                Cancel
              </button>
              <button className="primary-btn" type="submit">
                Add draft <Icon name="arrow" />
              </button>
            </div>
          </form>
        )}

        {listings.length ? (
          <div className="seller-listing-table-wrap">
            <table className="seller-listing-table">
              <thead>
                <tr>
                  <th>PRODUCT</th>
                  <th>CATEGORY</th>
                  <th>PRICE</th>
                  <th>STOCK</th>
                  <th>STATUS</th>
                  <th>
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {listings.map((listing) => (
                  <tr key={listing.id}>
                    <td>
                      <b>{listing.name}</b>
                      <small>{listing.description}</small>
                    </td>
                    <td>{listing.category}</td>
                    <td>${listing.price.toFixed(2)}</td>
                    <td>{listing.stock}</td>
                    <td>
                      <span className="seller-draft-status">Draft</span>
                    </td>
                    <td>
                      <button
                        className="seller-remove-button"
                        onClick={() =>
                          setListings((current) => current.filter((item) => item.id !== listing.id))
                        }
                        aria-label={`Remove ${listing.name} draft`}
                      >
                        <Icon name="trash" size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          !formOpen && (
            <div className="seller-empty-listings">
              <span>〰</span>
              <h3>Your product shelf is ready.</h3>
              <p>Add a product draft to start shaping your shop.</p>
              <button className="seller-text-button" onClick={() => setFormOpen(true)}>
                Create your first draft <Icon name="arrow" size={15} />
              </button>
            </div>
          )
        )}
      </section>
    </section>
  );
}
