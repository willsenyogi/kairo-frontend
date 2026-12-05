import { Icon } from "../components/Icon";
import { ProductCard } from "../components/ProductCard";
import { products } from "../data/products";
import type { Product } from "../types";
import "./ProductsPage.css";

type ProductsPageProps = {
  onAddToCart: (product: Product) => void;
  onBackToStore: () => void;
  onClearFilters: () => void;
  onSelectProduct: (product: Product) => void;
  products: Product[];
};

export function ProductsPage({
  onAddToCart,
  onBackToStore,
  onClearFilters,
  onSelectProduct,
  products,
}: ProductsPageProps) {
  const recommendedProducts = [...products].sort(
    (left, right) =>
      right.rating - left.rating ||
      right.reviews - left.reviews ||
      left.name.localeCompare(right.name),
  );

  return (
    <article className="products-page" id="shop">
      <div className="products-page-container">
        <button className="products-page-back" onClick={onBackToStore}>
          <Icon name="arrow" size={16} /> Back to the collection
        </button>

        <section className="products-page-heading">
          <div>
            <span className="section-kicker">THE COMMUNITY EDIT · ALL PIECES</span>
            <h1>Recommended for you.</h1>
            <p>Ranked by customer ratings, with review volume as a tie-breaker.</p>
          </div>
          <span className="products-page-count">
            {recommendedProducts.length.toString().padStart(2, "0")} pieces
          </span>
        </section>

        {recommendedProducts.length ? (
          <div className="product-grid">
            {recommendedProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                index={index}
                product={product}
                onAddToCart={onAddToCart}
                onSelect={onSelectProduct}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <span>〰</span>
            <h3>No pieces found</h3>
            <p>Try another search or category.</p>
            <button onClick={onClearFilters}>Clear filters</button>
          </div>
        )}
      </div>
    </article>
  );
}
