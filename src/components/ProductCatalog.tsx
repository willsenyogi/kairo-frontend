import type { Product } from "../types";
import type { MasterCategory } from "../api/masterCategories";
import { ALL_CATEGORIES_FILTER } from "../data/categories";
import { Icon } from "./Icon";
import { ProductCard } from "./ProductCard";

type ProductCatalogProps = {
  category: string;
  categories: MasterCategory[];
  categoriesLoading: boolean;
  filteredProducts: Product[];
  onAddToCart: (product: Product) => void;
  onCategoryChange: (category: string) => void;
  onClearFilters: () => void;
  onSelectProduct: (product: Product) => void;
  onViewAllProducts: () => void;
};

export function ProductCatalog({
  category,
  categories,
  categoriesLoading,
  filteredProducts,
  onAddToCart,
  onCategoryChange,
  onClearFilters,
  onSelectProduct,
  onViewAllProducts,
}: ProductCatalogProps) {
  return (
    <section className="catalog" id="shop">
      <div className="section-heading">
        <div>
          <span className="section-kicker">THE COMMUNITY EDIT • 01</span>
          <h2>Things worth keeping.</h2>
        </div>
        <p>Selected for form, function, and that hard-to-name feeling.</p>
      </div>
      <div className="catalog-toolbar">
        <label className="category-filter">
          <span>Browse category</span>
          <select
            value={category}
            onChange={(event) => onCategoryChange(event.target.value)}
            aria-label="Filter products by category"
          >
            <option value={ALL_CATEGORIES_FILTER}>All categories</option>
            {categoriesLoading && categories.length === 0 && (
              <option value="" disabled>
                Loading categories...
              </option>
            )}
            {categories.map((item) => (
              <option key={item.id} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
        <span className="catalog-result-count" aria-live="polite">
          {filteredProducts.length.toString().padStart(2, "0")}{" "}
          {filteredProducts.length === 1 ? "piece" : "pieces"}
        </span>
      </div>
      {filteredProducts.length ? (
        <>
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
          <div className="catalog-more">
            <button className="primary-btn" onClick={onViewAllProducts}>
              See more products <Icon name="arrow" size={16} />
            </button>
          </div>
        </>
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
