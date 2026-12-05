import { useEffect, useRef, useState, type FormEvent } from "react";
import type { SellerOrigin, SellerProfile, User } from "../../types";
import type { MasterCategory } from "../../api/masterCategories";
import { Icon } from "../../components/Icon";
import { LocationPicker } from "../../components/LocationPicker";
import type { LocationSelection } from "../../api/masterLocations";
import { formatRupiah } from "../../utils/formatRupiah";

type SellerProductPhoto = {
  id: string;
  file: File;
  previewUrl: string;
};

type SellerListingDraft = {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  description: string;
  photos: SellerProductPhoto[];
};

type SellerDashboardProps = {
  onBackToStore: () => void;
  onSaveSellerOrigin: (origin: SellerOrigin) => void;
  categories: MasterCategory[];
  categoriesLoading: boolean;
  user: User;
};

const maxProductPhotos = 8;
const maxPhotoSize = 10 * 1024 * 1024;

function sellerStats(seller: SellerProfile | null | undefined) {
  return {
    sales: seller?.salesCount ?? 0,
    reviews: seller?.reviewsCount ?? 0,
    rating: seller?.rating ?? 0,
  };
}

function sellerLocationSelection(seller: SellerProfile | null | undefined): LocationSelection {
  const provinceId = seller?.shipsFromProvinceId ?? null;
  const shipsFrom = seller?.shipsFrom;
  const cityId =
    provinceId === null
      ? null
      : typeof shipsFrom === "number"
        ? shipsFrom
        : (shipsFrom?.id ?? null);

  return {
    provinceId,
    provinceName: seller?.shipsFromProvinceName ?? "",
    cityId,
    cityName:
      seller?.shipsFromCityName ?? (typeof shipsFrom === "object" ? (shipsFrom?.name ?? "") : ""),
    districtId: null,
    districtName: "",
    subdistrictId: null,
    subdistrictName: "",
    postalCode: "",
  };
}

export function SellerDashboardPage({
  onBackToStore,
  onSaveSellerOrigin,
  categories,
  categoriesLoading,
  user,
}: SellerDashboardProps) {
  const [listings, setListings] = useState<SellerListingDraft[]>([]);
  const [formOpen, setFormOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [originOpen, setOriginOpen] = useState(false);
  const [originSelection, setOriginSelection] = useState<LocationSelection>(() =>
    sellerLocationSelection(user.seller),
  );
  const [originError, setOriginError] = useState("");
  const [photos, setPhotos] = useState<SellerProductPhoto[]>([]);
  const [photoError, setPhotoError] = useState("");
  const [photoDropActive, setPhotoDropActive] = useState(false);
  const photoInputRef = useRef<HTMLInputElement>(null);
  const photoUrls = useRef(new Set<string>());

  const stats = sellerStats(user.seller);
  const shipsFrom = user.seller?.shipsFrom;
  const originCityId = typeof shipsFrom === "number" ? shipsFrom : (shipsFrom?.id ?? undefined);
  const originCityName =
    user.seller?.shipsFromCityName ||
    (typeof shipsFrom === "object" ? (shipsFrom?.name ?? "") : "");

  useEffect(() => {
    if (!selectedCategory && categories.length > 0) {
      setSelectedCategory(categories[0].name);
    }
  }, [categories, selectedCategory]);

  function openOriginEditor() {
    setOriginSelection(sellerLocationSelection(user.seller));
    setOriginError("");
    setOriginOpen((current) => !current);
  }

  function saveOrigin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setOriginError("");
    if (
      originSelection.provinceId === null ||
      originSelection.cityId === null ||
      !originSelection.provinceName ||
      !originSelection.cityName
    ) {
      setOriginError("Select a province and city before saving your shipping origin.");
      return;
    }

    try {
      onSaveSellerOrigin({
        provinceId: originSelection.provinceId,
        provinceName: originSelection.provinceName,
        cityId: originSelection.cityId,
        cityName: originSelection.cityName,
      });
      setOriginOpen(false);
      setNotice(
        "Seller origin updated in this browser preview. It hasn't been sent to the backend.",
      );
    } catch (error) {
      setOriginError(error instanceof Error ? error.message : "Unable to save the seller origin.");
    }
  }

  useEffect(
    () => () => {
      photoUrls.current.forEach((url) => URL.revokeObjectURL(url));
      photoUrls.current.clear();
    },
    [],
  );

  function releasePhoto(photo: SellerProductPhoto) {
    URL.revokeObjectURL(photo.previewUrl);
    photoUrls.current.delete(photo.previewUrl);
  }

  function clearPhotos() {
    photos.forEach(releasePhoto);
    setPhotos([]);
    setPhotoError("");
    if (photoInputRef.current) photoInputRef.current.value = "";
  }

  function addPhotos(files: FileList | null) {
    if (!files?.length) return;

    const remaining = maxProductPhotos - photos.length;
    const accepted: SellerProductPhoto[] = [];
    const errors: string[] = [];

    if (remaining <= 0) {
      setPhotoError(`You can add up to ${maxProductPhotos} photos per product.`);
      return;
    }

    Array.from(files).forEach((file) => {
      if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
        errors.push(`${file.name}: use a JPG, PNG, or WebP image.`);
        return;
      }
      if (file.size > maxPhotoSize) {
        errors.push(`${file.name}: images must be 10 MB or smaller.`);
        return;
      }
      if (accepted.length >= remaining) {
        errors.push(`You can add up to ${maxProductPhotos} photos per product.`);
        return;
      }

      const previewUrl = URL.createObjectURL(file);
      photoUrls.current.add(previewUrl);
      accepted.push({
        id: crypto.randomUUID(),
        file,
        previewUrl,
      });
    });

    if (accepted.length) setPhotos((current) => [...current, ...accepted]);
    setPhotoError(errors.join(" "));
  }

  function makeCoverPhoto(photoId: string) {
    setPhotos((current) => {
      const selectedPhoto = current.find((photo) => photo.id === photoId);
      if (!selectedPhoto) return current;
      return [selectedPhoto, ...current.filter((photo) => photo.id !== photoId)];
    });
  }

  function addListing(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedCategory) {
      setNotice("Product categories are unavailable. Try again after they load.");
      return;
    }
    if (!photos.length) {
      setPhotoError("Add at least one product photo before creating this draft.");
      return;
    }

    const formData = new FormData(event.currentTarget);
    const listing: SellerListingDraft = {
      id: Date.now(),
      name: String(formData.get("name")),
      category: selectedCategory,
      price: Number(formData.get("price")),
      stock: Number(formData.get("stock")),
      description: String(formData.get("description")),
      photos,
    };

    setListings((current) => [listing, ...current]);
    setFormOpen(false);
    setPhotos([]);
    setPhotoError("");
    if (photoInputRef.current) photoInputRef.current.value = "";
    setNotice(
      "Product draft added to this preview. It has not been published or sent to the backend.",
    );
    event.currentTarget.reset();
  }

  function cancelListing() {
    clearPhotos();
    setFormOpen(false);
  }

  function removeListing(listing: SellerListingDraft) {
    listing.photos.forEach(releasePhoto);
    setListings((current) => current.filter((item) => item.id !== listing.id));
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
            <small>BUYER / ACCOUNT NAME</small>
            <b>{user.name}</b>
          </span>
        </div>
        <div>
          <span className="seller-account-mark">店</span>
          <span>
            <small>SHOP NAME</small>
            <b>{user.seller?.shopName || "Shop name not provided"}</b>
          </span>
        </div>
        <div>
          <span className="seller-account-mark">
            <Icon name="arrow" size={16} />
          </span>
          <span className="seller-origin-details">
            <small>SHIPPING ORIGIN</small>
            <b>
              {originCityName ||
                (originCityId !== undefined ? `City ID ${originCityId}` : "Origin not set")}
            </b>
            {user.seller?.shipsFromProvinceName && (
              <small>{user.seller.shipsFromProvinceName}</small>
            )}
          </span>
          <button type="button" className="seller-origin-edit" onClick={openOriginEditor}>
            {originOpen ? "Cancel" : originCityId !== undefined ? "Edit" : "Add"}
          </button>
        </div>
        <span className="seller-status">
          <i /> Seller profile
        </span>
      </div>

      {originOpen && (
        <form className="seller-origin-form" onSubmit={saveOrigin}>
          <div>
            <span className="section-kicker">SHOP SHIPPING ORIGIN</span>
            <h2>Select a city</h2>
          </div>
          <LocationPicker
            depth="city"
            required
            value={originSelection}
            onChange={setOriginSelection}
          />
          {originError && (
            <p className="seller-form-error" role="alert">
              {originError}
            </p>
          )}
          <p className="seller-form-footnote">
            This updates your local browser preview. A seller profile write endpoint is not
            connected yet.
          </p>
          <button className="primary-btn" type="submit">
            Save shipping origin
          </button>
        </form>
      )}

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
          <button
            className="primary-btn"
            onClick={() => (formOpen ? cancelListing() : setFormOpen(true))}
          >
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
                <select
                  name="category"
                  required
                  value={selectedCategory}
                  disabled={categoriesLoading || categories.length === 0}
                  onChange={(event) => setSelectedCategory(event.target.value)}
                >
                  {categoriesLoading || categories.length === 0 ? (
                    <option value="">
                      {categoriesLoading ? "Loading categories..." : "No categories available"}
                    </option>
                  ) : (
                    categories.map((category) => (
                      <option key={category.id} value={category.name}>
                        {category.name}
                      </option>
                    ))
                  )}
                </select>
              </label>
              <label className="seller-field">
                PRICE (IDR)
                <input name="price" type="number" min="1" step="1" required placeholder="48000" />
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
            <div className="seller-photo-field">
              <div className="seller-photo-heading">
                <span>PRODUCT PHOTOS</span>
                <small>
                  {photos.length}/{maxProductPhotos} · JPG, PNG, or WebP · up to 10 MB each
                </small>
              </div>
              <div
                className={`seller-photo-dropzone ${photoDropActive ? "is-active" : ""}`}
                onDragOver={(event) => {
                  event.preventDefault();
                  setPhotoDropActive(true);
                }}
                onDragLeave={() => setPhotoDropActive(false)}
                onDrop={(event) => {
                  event.preventDefault();
                  setPhotoDropActive(false);
                  addPhotos(event.dataTransfer.files);
                }}
              >
                <input
                  ref={photoInputRef}
                  className="seller-photo-input"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  onChange={(event) => {
                    addPhotos(event.currentTarget.files);
                    event.currentTarget.value = "";
                  }}
                  aria-label="Choose product photos"
                />
                <span className="seller-photo-upload-icon">
                  <Icon name="plus" size={20} />
                </span>
                <div>
                  <b>Drop product photos here</b>
                  <small>Show the details, materials, and scale of your piece.</small>
                </div>
                <button
                  type="button"
                  className="seller-photo-choose"
                  onClick={() => photoInputRef.current?.click()}
                  disabled={photos.length >= maxProductPhotos}
                >
                  Choose photos
                </button>
              </div>
              {photoError && (
                <p className="seller-form-error" role="alert">
                  {photoError}
                </p>
              )}
              {photos.length > 0 && (
                <div className="seller-photo-grid">
                  {photos.map((photo, index) => (
                    <div className="seller-photo-preview" key={photo.id}>
                      <img src={photo.previewUrl} alt={photo.file.name} />
                      {index === 0 ? (
                        <span className="seller-photo-cover">COVER</span>
                      ) : (
                        <button
                          className="seller-photo-make-cover"
                          type="button"
                          onClick={() => makeCoverPhoto(photo.id)}
                        >
                          Make cover
                        </button>
                      )}
                      <button
                        className="seller-photo-remove"
                        type="button"
                        onClick={() => {
                          releasePhoto(photo);
                          setPhotos((current) => current.filter((item) => item.id !== photo.id));
                        }}
                        aria-label={`Remove ${photo.file.name}`}
                      >
                        <Icon name="close" size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
              <small className="seller-photo-footnote">
                The cover photo appears first. Photos are previewed in this browser only and are not
                uploaded or saved to your account yet.
              </small>
            </div>
            <div className="seller-listing-actions">
              <button type="button" className="seller-text-button" onClick={cancelListing}>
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
                      <div className="seller-listing-product">
                        <img src={listing.photos[0].previewUrl} alt="" />
                        <div>
                          <b>{listing.name}</b>
                          <small>{listing.description}</small>
                        </div>
                      </div>
                    </td>
                    <td>{listing.category}</td>
                    <td>{formatRupiah(listing.price)}</td>
                    <td>{listing.stock}</td>
                    <td>
                      <span className="seller-draft-status">Draft</span>
                    </td>
                    <td>
                      <button
                        className="seller-remove-button"
                        onClick={() => removeListing(listing)}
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
