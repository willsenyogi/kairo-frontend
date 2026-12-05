import type { CartItem } from "../types";
import { formatRupiah } from "../utils/formatRupiah";
import { Icon } from "./Icon";

type CartDrawerProps = {
  cart: CartItem[];
  checkout: () => void;
  onClose: () => void;
  remove: (id: number) => void;
  subtotal: number;
  updateQty: (id: number, amount: number) => void;
};

export function CartDrawer({
  cart,
  checkout,
  onClose,
  remove,
  subtotal,
  updateQty,
}: CartDrawerProps) {
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="overlay drawer-overlay" onMouseDown={onClose}>
      <aside className="cart-drawer" onMouseDown={(event) => event.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="section-kicker">YOUR SELECTION</span>
            <h2>
              Shopping bag <i>({cartCount})</i>
            </h2>
          </div>
          <button onClick={onClose} aria-label="Close shopping bag">
            <Icon name="close" />
          </button>
        </div>
        <div className="cart-list">
          {cart.length ? (
            cart.map(({ product, qty }) => (
              <div className="cart-item" key={product.id}>
                <img src={product.image} alt="" />
                <div className="cart-item-info">
                  <span>{product.category}</span>
                  <h3>{product.name}</h3>
                  <strong>{formatRupiah(product.price)}</strong>
                  <div className="qty-control">
                    <button
                      onClick={() => updateQty(product.id, -1)}
                      aria-label={`Decrease ${product.name} quantity`}
                    >
                      <Icon name="minus" size={14} />
                    </button>
                    <span>{qty}</span>
                    <button
                      onClick={() => updateQty(product.id, 1)}
                      aria-label={`Increase ${product.name} quantity`}
                    >
                      <Icon name="plus" size={14} />
                    </button>
                  </div>
                </div>
                <button
                  className="remove"
                  onClick={() => remove(product.id)}
                  aria-label={`Remove ${product.name} from cart`}
                >
                  <Icon name="trash" size={17} />
                </button>
              </div>
            ))
          ) : (
            <div className="cart-empty">
              <div>〰</div>
              <h3>Your bag is feeling light.</h3>
              <p>Let’s find something worth keeping.</p>
              <button onClick={onClose}>Explore the edit</button>
            </div>
          )}
        </div>
        {cart.length > 0 && (
          <div className="cart-summary">
            <div>
              <span>Subtotal</span>
              <strong>{formatRupiah(subtotal)}</strong>
            </div>
            <p>Shipping calculated at checkout</p>
            <button className="primary-btn full" onClick={checkout}>
              Proceed to checkout <Icon name="arrow" />
            </button>
            <small>Secure checkout • Easy 30-day returns</small>
          </div>
        )}
      </aside>
    </div>
  );
}
