import { useState, type FormEvent } from "react";
import type { CartItem } from "../types";
import { formatRupiah } from "../utils/formatRupiah";
import { Icon } from "./Icon";

type CheckoutProps = {
  cart: CartItem[];
  onClose: () => void;
  onConfirm: () => void;
  subtotal: number;
};

export function Checkout({ cart, onClose, onConfirm, subtotal }: CheckoutProps) {
  const [payment, setPayment] = useState("card");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onConfirm();
  }

  return (
    <div className="overlay checkout-overlay">
      <div className="checkout-modal">
        <div className="modal-header">
          <div>
            <span className="section-kicker">ALMOST YOURS</span>
            <h2>Checkout</h2>
          </div>
          <button onClick={onClose} aria-label="Close checkout">
            <Icon name="close" />
          </button>
        </div>
        <form onSubmit={submit} className="checkout-grid">
          <div className="checkout-form">
            <div className="step-label">
              <b>01</b>
              <span>SHIPPING ADDRESS</span>
            </div>
            <div className="form-grid">
              <label className="wide">
                Full name
                <input required placeholder="Your full name" />
              </label>
              <label className="wide">
                Street address
                <input required placeholder="Street and building" />
              </label>
              <label>
                Province
                <input required placeholder="Province" />
              </label>
              <label>
                City
                <input required placeholder="City" />
              </label>
              <label>
                District
                <input required placeholder="District" />
              </label>
              <label>
                Subdistrict
                <input required placeholder="Subdistrict" />
              </label>
              <label>
                Postal code
                <input required placeholder="00000" />
              </label>
              <label>
                Phone
                <input required type="tel" placeholder="+62" />
              </label>
            </div>
            <div className="step-label">
              <b>02</b>
              <span>PAYMENT METHOD</span>
            </div>
            <div className="payment-options">
              <button
                type="button"
                className={payment === "card" ? "active" : ""}
                onClick={() => setPayment("card")}
              >
                <span>▰</span>
                <b>Credit card</b>
                <small>Visa, Mastercard</small>
              </button>
              <button
                type="button"
                className={payment === "bank" ? "active" : ""}
                onClick={() => setPayment("bank")}
              >
                <span>⌂</span>
                <b>Bank transfer</b>
                <small>Secure transfer</small>
              </button>
            </div>
          </div>
          <aside className="order-summary">
            <span className="section-kicker">ORDER SUMMARY</span>
            {cart.map((item) => (
              <div className="summary-item" key={item.product.id}>
                <img src={item.product.image} alt="" />
                <p>
                  <b>{item.product.name}</b>
                  <small>Qty {item.qty}</small>
                </p>
                <strong>{formatRupiah(item.product.price * item.qty)}</strong>
              </div>
            ))}
            <div className="totals">
              <p>
                <span>Subtotal</span>
                <span>{formatRupiah(subtotal)}</span>
              </p>
              <p>
                <span>Shipping</span>
                <span>Free</span>
              </p>
              <p className="total">
                <b>Total</b>
                <b>{formatRupiah(subtotal)}</b>
              </p>
            </div>
            <button className="primary-btn full" type="submit">
              Place order <Icon name="arrow" />
            </button>
            <small className="secure">By ordering, you agree to our store policies.</small>
          </aside>
        </form>
      </div>
    </div>
  );
}
