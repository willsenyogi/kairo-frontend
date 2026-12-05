import { useEffect, useMemo, useState } from "react";
import { AuthModal } from "./components/AuthModal";
import { BenefitsTicker } from "./components/BenefitsTicker";
import { CartDrawer } from "./components/CartDrawer";
import { Checkout } from "./components/Checkout";
import { Confirmation } from "./components/Confirmation";
import { HeroSection } from "./components/HeroSection";
import { Icon } from "./components/Icon";
import { ProductCatalog } from "./components/ProductCatalog";
import { ProductModal } from "./components/ProductModal";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { StorySection } from "./components/StorySection";
import { SellerCenterPage } from "./pages/seller/SellerCenterPage";
import { OurStoryPage } from "./pages/OurStoryPage";
import { SellerShopPage } from "./pages/SellerShopPage";
import { products } from "./data/products";
import type { AuthMode, CartItem, Product, ShopProfile, User } from "./types";

function App() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selected, setSelected] = useState<Product | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>("login");
  const [sellerCenterOpen, setSellerCenterOpen] = useState(false);
  const [storyPageOpen, setStoryPageOpen] = useState(false);
  const [shopProfile, setShopProfile] = useState<ShopProfile | null>(null);
  const [user, setUser] = useState<User | null>(() => {
    try {
      return JSON.parse(localStorage.getItem("kairo-user") || "null");
    } catch {
      return null;
    }
  });
  const [toast, setToast] = useState("");

  const filteredProducts = useMemo(
    () =>
      products.filter(
        (product) =>
          (category === "All" || product.category === category) &&
          product.name.toLowerCase().includes(search.toLowerCase()),
      ),
    [category, search],
  );

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.qty, 0);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  function addToCart(product: Product, quantity = 1) {
    setCart((current) => {
      const found = current.find((item) => item.product.id === product.id);
      return found
        ? current.map((item) =>
            item.product.id === product.id ? { ...item, qty: item.qty + quantity } : item,
          )
        : [...current, { product, qty: quantity }];
    });
    setToast(`${product.name} added to your bag`);
  }

  function updateQty(id: number, amount: number) {
    setCart((current) =>
      current
        .map((item) => (item.product.id === id ? { ...item, qty: item.qty + amount } : item))
        .filter((item) => item.qty > 0),
    );
  }

  function signOut() {
    localStorage.removeItem("kairo-user");
    setUser(null);
    setToast("Signed out. See you soon!");
  }

  function completeCheckout() {
    setCheckoutOpen(false);
    setConfirmed(true);
    setCart([]);
  }

  function completeSignIn(newUser: User) {
    setUser(newUser);
    localStorage.setItem("kairo-user", JSON.stringify(newUser));
    setAuthOpen(false);
    setToast(`Welcome to KAIRO, ${newUser.name.split(" ")[0]}!`);
  }

  function openSellerCenter() {
    setShopProfile(null);
    setStoryPageOpen(false);
    setSellerCenterOpen(true);
    window.scrollTo(0, 0);
  }

  function openStoryPage() {
    setShopProfile(null);
    setSellerCenterOpen(false);
    setStoryPageOpen(true);
    window.scrollTo(0, 0);
  }

  function openSellerShop(seller: ShopProfile) {
    setSellerCenterOpen(false);
    setStoryPageOpen(false);
    setShopProfile(seller);
    setSelected(null);
    window.scrollTo(0, 0);
  }

  function backToStore() {
    setSellerCenterOpen(false);
    setStoryPageOpen(false);
    setShopProfile(null);
    window.scrollTo(0, 0);
  }

  return (
    <div className="app-shell">
      <SiteHeader
        category={category}
        cartCount={cartCount}
        onCategoryChange={setCategory}
        onOpenCart={() => setCartOpen(true)}
        onOpenSellerCenter={openSellerCenter}
        onOpenStory={openStoryPage}
        onOpenSignIn={() => setAuthOpen(true)}
        onSearchChange={setSearch}
        onSignOut={signOut}
        search={search}
        user={user}
      />
      <main>
        {sellerCenterOpen ? (
          <SellerCenterPage
            user={user}
            onBackToStore={backToStore}
            onOpenSignIn={() => setAuthOpen(true)}
          />
        ) : storyPageOpen ? (
          <OurStoryPage onBackToStore={backToStore} onOpenSellerCenter={openSellerCenter} />
        ) : shopProfile ? (
          <SellerShopPage
            seller={shopProfile}
            products={products.filter((product) => product.seller.id === shopProfile.id)}
            onAddToCart={addToCart}
            onBackToStore={backToStore}
            onSelectProduct={setSelected}
          />
        ) : (
          <>
            <HeroSection onSelectProduct={setSelected} />
            <BenefitsTicker />
            <ProductCatalog
              category={category}
              filteredProducts={filteredProducts}
              onAddToCart={addToCart}
              onCategoryChange={setCategory}
              onClearFilters={() => {
                setSearch("");
                setCategory("All");
              }}
              onSelectProduct={setSelected}
            />
            <StorySection onReadStory={openStoryPage} />
          </>
        )}
      </main>
      <SiteFooter />

      {cartOpen && (
        <CartDrawer
          cart={cart}
          subtotal={subtotal}
          onClose={() => setCartOpen(false)}
          updateQty={updateQty}
          remove={(id) => setCart((items) => items.filter((item) => item.product.id !== id))}
          checkout={() => {
            setCartOpen(false);
            setCheckoutOpen(true);
          }}
        />
      )}
      {selected && (
        <ProductModal
          product={selected}
          onClose={() => setSelected(null)}
          add={(quantity) => {
            addToCart(selected, quantity);
            setSelected(null);
            setCartOpen(true);
          }}
          onOpenSellerShop={openSellerShop}
        />
      )}
      {checkoutOpen && (
        <Checkout
          subtotal={subtotal}
          cart={cart}
          onClose={() => setCheckoutOpen(false)}
          onConfirm={completeCheckout}
        />
      )}
      {confirmed && <Confirmation onClose={() => setConfirmed(false)} />}
      {authOpen && (
        <AuthModal
          mode={authMode}
          setMode={setAuthMode}
          onClose={() => setAuthOpen(false)}
          onSuccess={completeSignIn}
        />
      )}
      {toast && (
        <div className="toast">
          <span>
            <Icon name="check" size={18} />
          </span>
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
