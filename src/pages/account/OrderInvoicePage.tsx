import type { AccountOrder, User } from "../../types";
import { formatRupiah } from "../../utils/formatRupiah";
import { Icon } from "../../components/Icon";
import { formatAccountDate, orderStatusLabels } from "./accountUtils";

type OrderInvoicePageProps = {
  onBack: () => void;
  order: AccountOrder;
  buyer: Pick<User, "name" | "email">;
};

export function OrderInvoicePage({ onBack, order, buyer }: OrderInvoicePageProps) {
  const shopName = order.orderDetails[0]?.product.seller.shopName ?? "KAIRO Shop";

  return (
    <article className="account-invoice">
      <button className="account-back-button" onClick={onBack}>
        <Icon name="arrow" size={16} /> Back to orders
      </button>

      <div className="account-invoice-header">
        <div>
          <span className="section-kicker">ORDER INVOICE</span>
          <h2>Thank you for your order.</h2>
        </div>
        <span className={`account-order-status status-${order.status}`}>
          {orderStatusLabels[order.status]}
        </span>
      </div>

      <div className="account-invoice-sheet">
        <div className="account-invoice-meta">
          <div>
            <small>ORDER NUMBER</small>
            <b>#{order.id}</b>
          </div>
          <div>
            <small>TRANSACTION ID</small>
            <b>{order.transactionId}</b>
          </div>
          <div>
            <small>ORDER DATE</small>
            <b>{formatAccountDate(order.createdAt)}</b>
          </div>
        </div>

        <div className="account-invoice-addresses">
          <section>
            <span className="section-kicker">BUYER / ACCOUNT NAME</span>
            <b>{buyer.name}</b>
            <p>{buyer.email}</p>
          </section>
          <section>
            <span className="section-kicker">SHOP NAME</span>
            <b>{shopName}</b>
            <p>Seller shop for this order</p>
          </section>
          <section>
            <span className="section-kicker">SHIPPING TO</span>
            <b>{order.shippingAddress.label}</b>
            <p>
              {order.shippingAddress.street}
              <br />
              {order.shippingAddress.cityName} {order.shippingAddress.zipCode}
            </p>
          </section>
          <section>
            <span className="section-kicker">PAYMENT</span>
            <b>{order.payment.method.name}</b>
            <p>
              {order.payment.status} · {formatAccountDate(order.payment.paymentDate)}
              <br />
              Reference: {order.payment.transactionId}
            </p>
          </section>
        </div>

        <div className="account-invoice-table-wrap">
          <table className="account-invoice-table">
            <thead>
              <tr>
                <th>ITEM</th>
                <th>UNIT PRICE</th>
                <th>QTY</th>
                <th>LINE TOTAL</th>
              </tr>
            </thead>
            <tbody>
              {order.orderDetails.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="account-invoice-product">
                      <img src={item.product.image} alt="" />
                      <span>
                        <b>{item.product.name}</b>
                        <small>{item.product.category}</small>
                      </span>
                    </div>
                  </td>
                  <td>{formatRupiah(item.unitPrice)}</td>
                  <td>{item.quantity}</td>
                  <td>{formatRupiah(item.totalPrice)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="account-invoice-totals">
          <p>
            <span>Subtotal</span>
            <b>{formatRupiah(order.subTotal)}</b>
          </p>
          <p>
            <span>Shipping</span>
            <b>{order.shippingCost ? formatRupiah(order.shippingCost) : "Free"}</b>
          </p>
          <p>
            <span>Tax</span>
            <b>{formatRupiah(order.tax)}</b>
          </p>
          <p className="account-invoice-grand-total">
            <span>Total paid</span>
            <b>{formatRupiah(order.total)}</b>
          </p>
        </div>

        <div className="account-invoice-foot">
          <span>会 KAIRO</span>
          <p>This invoice is a preview based on KAIRO’s current order model.</p>
        </div>
      </div>
    </article>
  );
}
