import type { AccountOrder, Product } from "../../types";
import { formatRupiah } from "../../utils/formatRupiah";
import { Icon } from "../../components/Icon";
import { formatAccountDate, orderStatusLabels } from "./accountUtils";

type OrdersPageProps = {
  onOpenInvoice: (order: AccountOrder) => void;
  onRateProduct: (product: Product) => void;
  orders: AccountOrder[];
  reviewedProductIds: Set<number>;
};

export function OrdersPage({
  onOpenInvoice,
  onRateProduct,
  orders,
  reviewedProductIds,
}: OrdersPageProps) {
  return (
    <section className="account-section">
      <div className="account-section-heading">
        <div>
          <span className="section-kicker">YOUR PURCHASES</span>
          <h2>Order history</h2>
        </div>
        <span className="account-count">{orders.length.toString().padStart(2, "0")} ORDERS</span>
      </div>

      {orders.length ? (
        <div className="account-order-list">
          {orders.map((order) => (
            <article className="account-order-card" key={order.id}>
              <header>
                <div>
                  <small>ORDER #{order.id}</small>
                  <small>
                    SHOP · {order.orderDetails[0]?.product.seller.shopName ?? "KAIRO Shop"}
                  </small>
                  <b>{formatAccountDate(order.createdAt)}</b>
                </div>
                <span className={`account-order-status status-${order.status}`}>
                  {orderStatusLabels[order.status]}
                </span>
              </header>
              <div className="account-order-items">
                {order.orderDetails.map((item) => {
                  const reviewed = reviewedProductIds.has(item.product.id);
                  return (
                    <div className="account-order-item" key={item.id}>
                      <img src={item.product.image} alt="" />
                      <div className="account-order-item-copy">
                        <b>{item.product.name}</b>
                        <small>
                          {item.quantity} × {formatRupiah(item.unitPrice)}
                        </small>
                      </div>
                      <strong>{formatRupiah(item.totalPrice)}</strong>
                      {order.status === 4 && (
                        <button
                          className={
                            reviewed ? "account-rate-button is-reviewed" : "account-rate-button"
                          }
                          onClick={() => !reviewed && onRateProduct(item.product)}
                          disabled={reviewed}
                        >
                          <Icon name="star" size={15} /> {reviewed ? "Rated" : "Rate product"}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
              <footer>
                <span>
                  {order.orderDetails.length} items <i /> Total <b>{formatRupiah(order.total)}</b>
                </span>
                <button className="account-secondary-button" onClick={() => onOpenInvoice(order)}>
                  View invoice <Icon name="arrow" size={15} />
                </button>
              </footer>
            </article>
          ))}
        </div>
      ) : (
        <div className="account-empty-state">
          <span>〰</span>
          <h3>No orders yet.</h3>
          <p>Your purchases will appear here after you place an order.</p>
        </div>
      )}
    </section>
  );
}
