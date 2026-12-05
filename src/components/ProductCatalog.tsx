import type { Product } from "../types";
import { ProductCard } from "./ProductCard";

const categories = ["All", "Apparel", "Tech", "Collectibles", "Lifestyle"];

type ProductCatalogProps = {
  category: string;
  filteredProducts: Product[];
  onAddToCart: (product: Product) => void;
  onCategoryChange: (category: string) => void;
  onClearFilters: () => void;
  onSelectProduct: (product: Product) => void;
};

export function ProductCatalog({
  category,
  filteredProducts,
  onAddToCart,
  onCategoryChange,
  onClearFilters,
  onSelectProduct,
}: ProductCatalogProps) {
  return (
    <section className="catalog" id="shop">
      <div className="section-heading">
        <div>
          <span className="section-kicker">THE KAIRO EDIT • 01</span>
          <h2>Things worth keeping.</h2>
        </div>
        <p>Selected for form, function, and that hard-to-name feeling.</p>
      </div>
      <div className="filter-row">
        <div className="filter-pills">
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "active" : ""}
              onClick={() => onCategoryChange(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <span>{filteredProducts.length.toString().padStart(2, "0")} pieces</span>
      </div>
      {filteredProducts.length ? (
        <div className="product-grid">
          {filteredProducts.map((product, index) => (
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
    </section>
  );
}
