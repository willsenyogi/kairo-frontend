import { products } from "../data/products";
import { Icon } from "./Icon";
import type { Product } from "../types";
import { formatRupiah } from "../utils/formatRupiah";

export function HeroSection({
  onNavigateShop,
  onSelectProduct,
}: {
  onNavigateShop: () => void;
  onSelectProduct: (product: Product) => void;
}) {
  const featuredProduct = products[0];

  return (
    <section className="hero">
      <div className="hero-copy">
        <div className="eyebrow">
          <span>CURATED IN TOKYO</span>
          <i>✦</i>
        </div>
        <h1>
          Made for your
          <br />
          <em>everyday story.</em>
        </h1>
        <p>
          Objects with character. Thoughtfully selected pieces that make daily rituals feel a little
          more extraordinary.
        </p>
        <div className="hero-actions">
          <a
            href="#shop"
            className="primary-btn"
            onClick={(event) => {
              event.preventDefault();
              onNavigateShop();
            }}
          >
            Shop the collection <Icon name="arrow" />
          </a>
          <div className="social-proof">
            <div className="mini-avatars">
              <span>A</span>
              <span>K</span>
              <span>M</span>
            </div>
            <p>
              <b>4.9 / 5</b>
              <br />
              from 2,000+ stories
            </p>
          </div>
        </div>
        <div className="scribble-arrow">
          ↳ <span>Find your new favorite</span>
        </div>
      </div>
      <div className="hero-visual">
        <div className="halftone" />
        <div className="hero-frame">
          <img src={featuredProduct.image} alt={featuredProduct.name} />
          <button onClick={() => onSelectProduct(featuredProduct)} className="hero-product-label">
            <span>
              <small>FEATURED DROP</small>
              <b>{featuredProduct.name}</b>
            </span>
            <span>{formatRupiah(featuredProduct.price)}</span>
          </button>
        </div>
        <div className="stamp">
          NEW
          <br />
          <small>新作</small>
        </div>
        <div className="doodle doodle-star">✦</div>
        <div className="doodle doodle-lines">///</div>
      </div>
    </section>
  );
}
