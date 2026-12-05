import { products } from "../data/products";
import { Icon } from "./Icon";
import "./HomeSections.css";

type ShopByCategorySectionProps = {
  onSelectCategory: (category: string) => void;
};

const categories = [...new Set(products.map((product) => product.category))];

export function ShopByCategorySection({ onSelectCategory }: ShopByCategorySectionProps) {
  return (
    <section className="home-categories">
      <div className="home-categories-heading">
        <div>
          <span className="section-kicker">FIND YOUR NEXT FAVORITE</span>
          <h2>Start with what you love.</h2>
        </div>
        <p>Explore the edit by category, then meet the pieces that make it yours.</p>
      </div>
      <div className="home-category-grid">
        {categories.map((category) => {
          const categoryProducts = products.filter((product) => product.category === category);
          const featuredProduct = categoryProducts[0];

          return (
            <button
              className="home-category-card"
              key={category}
              style={{
                backgroundImage: `linear-gradient(180deg, rgba(12, 21, 32, 0.18), transparent 35%, rgba(12, 21, 32, 0.82)), url("${featuredProduct.image}")`,
              }}
              onClick={() => onSelectCategory(category)}
              aria-label={`Browse ${category}, ${categoryProducts.length} ${
                categoryProducts.length === 1 ? "piece" : "pieces"
              }`}
            >
              <span className="home-category-count">
                {categoryProducts.length.toString().padStart(2, "0")}{" "}
                {categoryProducts.length === 1 ? "PIECE" : "PIECES"}
              </span>
              <span className="home-category-title">
                {category}
                <Icon name="arrow" size={18} />
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
