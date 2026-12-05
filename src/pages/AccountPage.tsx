import { useState } from "react";
import { Icon } from "../components/Icon";
import { sampleAddress, sampleOrders } from "../data/account";
import type { AccountAddress, AccountAddressInput, Product, ProductReview, User } from "../types";
import { OrderInvoicePage } from "./account/OrderInvoicePage";
import { OrdersPage } from "./account/OrdersPage";
import { ProfilePage } from "./account/ProfilePage";
import { RatingDialog } from "./account/RatingDialog";
import { ReviewsPage } from "./account/ReviewsPage";
import { SettingsPage } from "./account/SettingsPage";
import "./account/Account.css";

type AccountTab = "profile" | "orders" | "reviews" | "settings";

type AccountPageProps = {
  onBackToStore: () => void;
  onSaveProfile: (name: string, email: string) => void;
  onSubmitReview: (productId: number, rating: number, comment: string) => void;
  productReviews: ProductReview[];
  products: Product[];
  user: User;
};

const tabs: { id: AccountTab; label: string; icon: "user" | "bag" | "star" | "arrow" }[] = [
  { id: "profile", label: "Profile", icon: "user" },
  { id: "orders", label: "Orders & invoices", icon: "bag" },
  { id: "reviews", label: "Ratings & reviews", icon: "star" },
  { id: "settings", label: "Account settings", icon: "arrow" },
];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isAccountAddress(value: unknown): value is AccountAddress {
  if (
    !isRecord(value) ||
    typeof value.id !== "number" ||
    typeof value.userId !== "number" ||
    typeof value.label !== "string" ||
    typeof value.street !== "string" ||
    typeof value.cityId !== "number" ||
    typeof value.cityName !== "string" ||
    typeof value.zipCode !== "string"
  ) {
    return false;
  }

  return (
    (value.provinceId === undefined || typeof value.provinceId === "number") &&
    (value.provinceName === undefined || typeof value.provinceName === "string") &&
    (value.districtId === undefined || typeof value.districtId === "number") &&
    (value.districtName === undefined || typeof value.districtName === "string") &&
    (value.subdistrictId === undefined || typeof value.subdistrictId === "number") &&
    (value.subdistrictName === undefined || typeof value.subdistrictName === "string")
  );
}

function readAddresses(userId: number) {
  try {
    const saved = localStorage.getItem(`kairo-account-addresses:${userId}`);
    if (saved === null) {
      return { addresses: [{ ...sampleAddress, userId }], notice: "" };
    }

    const parsed: unknown = JSON.parse(saved);
    if (!Array.isArray(parsed) || !parsed.every(isAccountAddress)) {
      throw new Error("Saved address data has an invalid format.");
    }

    return {
      addresses: parsed.map((address) => ({ ...address, userId })),
      notice: "",
    };
  } catch (error) {
    console.error("Unable to load saved account addresses.", error);
    return {
      addresses: [{ ...sampleAddress, userId }],
      notice: "Saved addresses could not be loaded. The sample address is shown instead.",
    };
  }
}

export function AccountPage({
  onBackToStore,
  onSaveProfile,
  onSubmitReview,
  productReviews,
  products,
  user,
}: AccountPageProps) {
  const [activeTab, setActiveTab] = useState<AccountTab>("orders");
  const [selectedOrder, setSelectedOrder] = useState<(typeof sampleOrders)[number] | null>(null);
  const [ratingProduct, setRatingProduct] = useState<Product | null>(null);
  const accountUserId = user.id ?? 1;
  const [addressState, setAddressState] = useState(() => readAddresses(accountUserId));
  const addresses = addressState.addresses;
  const orders = sampleOrders.map((order) => ({
    ...order,
    userId: accountUserId,
    shippingAddress: { ...order.shippingAddress, userId: accountUserId },
  }));
  const reviewedProductIds = new Set(
    productReviews
      .filter((review) => review.userId === accountUserId)
      .map((review) => review.productId),
  );

  function submitRating(rating: number, comment: string) {
    if (!ratingProduct) return;
    onSubmitReview(ratingProduct.id, rating, comment);
    setRatingProduct(null);
  }

  function storeAddresses(nextAddresses: AccountAddress[]) {
    const scopedAddresses = nextAddresses.map((address) => ({
      ...address,
      userId: accountUserId,
    }));

    try {
      localStorage.setItem(
        `kairo-account-addresses:${accountUserId}`,
        JSON.stringify(scopedAddresses),
      );
      setAddressState({ addresses: scopedAddresses, notice: "" });
    } catch (error) {
      console.error("Unable to save account addresses.", error);
      setAddressState({
        addresses: scopedAddresses,
        notice:
          "Address changes are active for this session but couldn't be saved in this browser.",
      });
    }
  }

  function saveAddress(input: AccountAddressInput) {
    const id = input.id ?? Date.now();
    const address: AccountAddress = { ...input, id, userId: accountUserId };
    const nextAddresses = input.id
      ? addresses.map((current) => (current.id === input.id ? address : current))
      : [address, ...addresses];
    storeAddresses(nextAddresses);
  }

  function deleteAddress(id: number) {
    storeAddresses(addresses.filter((address) => address.id !== id));
  }

  return (
    <section className="account-page">
      <button className="account-back-button" onClick={onBackToStore}>
        <Icon name="arrow" size={16} /> Back to KAIRO
      </button>

      <header className="account-page-heading">
        <div>
          <span className="section-kicker">YOUR KAIRO ACCOUNT</span>
          <h1>
            Hello, <em>{user.name.split(" ")[0]}.</em>
          </h1>
          <p>Keep track of your orders, details, and the pieces you’ve loved.</p>
        </div>
        <span className="account-page-mark" aria-hidden="true">
          会
        </span>
      </header>

      <p className="account-preview-notice">
        Location options load from the backend. Address changes are saved in this browser preview;
        order, payment, review, and address write APIs are not connected yet.
      </p>

      <div className="account-layout">
        <nav className="account-tabs" aria-label="Account sections">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={activeTab === tab.id ? "account-tab-button active" : "account-tab-button"}
              onClick={() => {
                setSelectedOrder(null);
                setActiveTab(tab.id);
              }}
              aria-current={activeTab === tab.id ? "page" : undefined}
            >
              <Icon name={tab.icon} size={17} />
              {tab.label}
              {tab.id === "orders" && <span>{orders.length}</span>}
            </button>
          ))}
        </nav>

        <main className="account-content">
          {selectedOrder ? (
            <OrderInvoicePage
              order={selectedOrder}
              buyer={user}
              onBack={() => setSelectedOrder(null)}
            />
          ) : activeTab === "profile" ? (
            <ProfilePage
              user={user}
              orders={orders}
              addresses={addresses}
              addressNotice={addressState.notice}
              onSaveAddress={saveAddress}
              onDeleteAddress={deleteAddress}
            />
          ) : activeTab === "orders" ? (
            <OrdersPage
              orders={orders}
              reviewedProductIds={reviewedProductIds}
              onOpenInvoice={setSelectedOrder}
              onRateProduct={setRatingProduct}
            />
          ) : activeTab === "reviews" ? (
            <ReviewsPage
              userId={accountUserId}
              orders={orders}
              reviews={productReviews}
              products={products}
              onRateProduct={setRatingProduct}
            />
          ) : (
            <SettingsPage user={user} onSaveProfile={onSaveProfile} />
          )}
        </main>
      </div>

      {ratingProduct && (
        <RatingDialog
          product={ratingProduct}
          onClose={() => setRatingProduct(null)}
          onSubmit={submitRating}
        />
      )}
    </section>
  );
}
