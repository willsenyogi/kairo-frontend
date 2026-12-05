import type { Product } from "../types";
import { formatRupiah } from "../utils/formatRupiah";
import { Icon } from "./Icon";

type ProductCardProps = {
  index: number;
  onAddToCart: (product: Product) => void;
  onSelect: (product: Product) => void;
  product: Product;
};

export function ProductCard({ index, onAddToCart, onSelect, product }: ProductCardProps) {
  return (
    <article className={`product-card card-${index % 3}`}>
      <button className="product-image" onClick={() => onSelect(product)}>
        <img className="image-main" src={product.image} alt={product.name} />
        <img className="image-alt" src={product.altImage} alt="" />
        {product.badge && (
          <span className={`product-badge ${product.badge === "SALE" ? "sale" : ""}`}>
            {product.badge}
            <small>{product.badge === "SALE" ? "セール" : "新作"}</small>
          </span>
        )}
        <span className="view-note">VIEW PIECE ↗</span>
      </button>
      <div className="product-info">
        <div className="product-topline">
          <span>{product.category}</span>
          <span className="rating">
            <Icon name="star" size={13} /> {product.rating} <i>({product.reviews})</i>
          </span>
        </div>
        <div className="product-seller-name">by {product.seller.shopName}</div>
        <button className="product-title" onClick={() => onSelect(product)}>
          {product.name}
        </button>
        <div className="product-bottom">
          <strong>{formatRupiah(product.price)}</strong>
          <button onClick={() => onAddToCart(product)} aria-label={`Add ${product.name} to cart`}>
            <Icon name="plus" size={18} /> Add
          </button>
        </div>
      </div>
    </article>
  );
}
