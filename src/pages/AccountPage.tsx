import { useState } from "react";
import { Icon } from "../components/Icon";
import { sampleAddress, sampleOrders } from "../data/account";
import type { Product, ProductReview, User } from "../types";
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
  const orders = sampleOrders.map((order) => ({
    ...order,
    userId: accountUserId,
    shippingAddress: { ...order.shippingAddress, userId: accountUserId },
  }));
  const addresses = [{ ...sampleAddress, userId: accountUserId }];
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
        Preview data is shown here. The backend currently has account and product routes, but order,
        address, payment, and review APIs are not connected yet.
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
            <ProfilePage user={user} orders={orders} addresses={addresses} />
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
