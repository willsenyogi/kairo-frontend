import { useState } from "react";
import type { User } from "../types";
import type { MasterCategory } from "../api/masterCategories";
import { ALL_CATEGORIES_FILTER } from "../data/categories";
import { Icon } from "./Icon";

type SiteHeaderProps = {
  category: string;
  categories: MasterCategory[];
  categoriesLoading: boolean;
  cartCount: number;
  onCategoryChange: (category: string) => void;
  onOpenCart: () => void;
  onOpenAccount: () => void;
  onOpenSellerCenter: () => void;
  onOpenStory: () => void;
  onOpenSignIn: () => void;
  onNavigateShop: () => void;
  onSearchChange: (search: string) => void;
  onSignOut: () => void;
  search: string;
  user: User | null;
};

export function SiteHeader({
  category,
  categories,
  categoriesLoading,
  cartCount,
  onCategoryChange,
  onOpenCart,
  onOpenAccount,
  onOpenSellerCenter,
  onOpenStory,
  onOpenSignIn,
  onNavigateShop,
  onSearchChange,
  onSignOut,
  search,
  user,
}: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  function closeMobileMenu() {
    setMobileOpen(false);
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <button
          className="mobile-menu"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label="Open menu"
        >
          <Icon name="menu" />
        </button>
        <a href="#" className="logo" aria-label="Kairo home">
          <span>KAIRO</span>
          <small>カイロ</small>
          <i />
        </a>
        <nav className={mobileOpen ? "nav-links open" : "nav-links"}>
          <a
            href="#shop"
            onClick={(event) => {
              event.preventDefault();
              closeMobileMenu();
              onNavigateShop();
            }}
          >
            New in
          </a>
          <a
            href="#shop"
            onClick={(event) => {
              event.preventDefault();
              closeMobileMenu();
              onNavigateShop();
            }}
          >
            Collection
          </a>
          <a
            href="#our-story"
            onClick={(event) => {
              event.preventDefault();
              closeMobileMenu();
              onOpenStory();
            }}
          >
            Our story
          </a>
          <a
            href="#seller"
            className="seller-menu-link"
            onClick={(event) => {
              event.preventDefault();
              closeMobileMenu();
              onOpenSellerCenter();
            }}
          >
            Sell with us
          </a>
        </nav>
        <div className="header-actions">
          <div className="header-search">
            <Icon name="search" size={18} />
            <input
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search the edit..."
              aria-label="Search products"
            />
            <select
              value={category}
              onChange={(event) => onCategoryChange(event.target.value)}
              aria-label="Product category"
            >
              <option value={ALL_CATEGORIES_FILTER}>All</option>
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
          </div>
          <button className="seller-link" onClick={onOpenSellerCenter}>
            Sell with us <Icon name="arrow" size={16} />
          </button>
          {user ? (
            <div className="user-menu">
              <button
                className="user-account-link"
                onClick={onOpenAccount}
                aria-label="Open My account"
              >
                <span className="avatar">{user.name.slice(0, 1).toUpperCase()}</span>
                <span className="user-name">My account</span>
              </button>
              <button className="logout-button" onClick={onSignOut}>
                Logout
              </button>
            </div>
          ) : (
            <button className="icon-btn" onClick={onOpenSignIn} aria-label="Sign in">
              <Icon name="user" />
            </button>
          )}
          <button
            className="icon-btn cart-button"
            onClick={onOpenCart}
            aria-label={`Cart with ${cartCount} items`}
          >
            <Icon name="bag" />
            {cartCount > 0 && <span>{cartCount}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}
