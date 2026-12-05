import { useEffect, useMemo, useState } from "react";
import { AuthModal } from "./components/AuthModal";
import { BenefitsTicker } from "./components/BenefitsTicker";
import { CartDrawer } from "./components/CartDrawer";
import { CurationSection } from "./components/CurationSection";
import { Checkout } from "./components/Checkout";
import { Confirmation } from "./components/Confirmation";
import { HeroSection } from "./components/HeroSection";
import { Icon } from "./components/Icon";
import { HeroOfTheWeekSection } from "./components/HeroOfTheWeekSection";
import { ProductCatalog } from "./components/ProductCatalog";
import { ProductModal } from "./components/ProductModal";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { SellerInvitationSection } from "./components/SellerInvitationSection";
import { ShopByCategorySection } from "./components/ShopByCategorySection";
import { StorySection } from "./components/StorySection";
import { AccountPage } from "./pages/AccountPage";
import { SellerCenterPage } from "./pages/seller/SellerCenterPage";
import { OurStoryPage } from "./pages/OurStoryPage";
import { SellerShopPage } from "./pages/SellerShopPage";
import { ProductsPage } from "./pages/ProductsPage";
import { products } from "./data/products";
import { sampleProductReviews } from "./data/account";
import { getMasterCategories, type MasterCategory } from "./api/masterCategories";
import { ALL_CATEGORIES_FILTER } from "./data/categories";
import type {
  AuthMode,
  CartItem,
  Product,
  ProductReview,
  SellerOrigin,
  ShopProfile,
  User,
} from "./types";

function App() {
  const [category, setCategory] = useState(ALL_CATEGORIES_FILTER);
  const [categories, setCategories] = useState<MasterCategory[]>([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [categoriesError, setCategoriesError] = useState("");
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
  const [accountOpen, setAccountOpen] = useState(false);
  const [productsPageOpen, setProductsPageOpen] = useState(false);
  const [shopProfile, setShopProfile] = useState<ShopProfile | null>(null);
  const [productReviews, setProductReviews] = useState<ProductReview[]>(sampleProductReviews);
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
          (category === ALL_CATEGORIES_FILTER || product.category === category) &&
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

  useEffect(() => {
    let active = true;
    getMasterCategories()
      .then((loadedCategories) => {
        if (active) setCategories(loadedCategories);
      })
      .catch((error: unknown) => {
        console.error("Unable to load product categories.", error);
        if (active) {
          setCategoriesError(
            error instanceof Error ? error.message : "Unable to load product categories.",
          );
        }
      })
      .finally(() => {
        if (active) setCategoriesLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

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
    setAccountOpen(false);
    setProductReviews(sampleProductReviews);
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
    setAccountOpen(false);
    setProductsPageOpen(false);
    setShopProfile(null);
    setStoryPageOpen(false);
    setSellerCenterOpen(true);
    window.scrollTo(0, 0);
  }

  function openStoryPage() {
    setAccountOpen(false);
    setProductsPageOpen(false);
    setShopProfile(null);
    setSellerCenterOpen(false);
    setStoryPageOpen(true);
    window.scrollTo(0, 0);
  }

  function openSellerShop(seller: ShopProfile) {
    setAccountOpen(false);
    setProductsPageOpen(false);
    setSellerCenterOpen(false);
    setStoryPageOpen(false);
    setShopProfile(seller);
    setSelected(null);
    window.scrollTo(0, 0);
  }

  function openAccount() {
    if (!user) {
      setAuthOpen(true);
      return;
    }
    setSellerCenterOpen(false);
    setStoryPageOpen(false);
    setShopProfile(null);
    setProductsPageOpen(false);
    setAccountOpen(true);
    window.scrollTo(0, 0);
  }

  function saveAccountProfile(name: string, email: string) {
    if (!user) throw new Error("Sign in to update your account details.");
    const updatedUser = { ...user, name, email };
    try {
      localStorage.setItem("kairo-user", JSON.stringify(updatedUser));
    } catch (error) {
      console.error("Unable to save account details.", error);
      throw new Error("We couldn't save your account details in this browser.");
    }
    setUser(updatedUser);
  }

  function saveSellerOrigin(origin: SellerOrigin) {
    if (!user?.seller) throw new Error("Sign in with a seller account to update the shop origin.");
    const updatedUser: User = {
      ...user,
      seller: {
        ...user.seller,
        shipsFrom: origin.cityId,
        shipsFromCityName: origin.cityName,
        shipsFromProvinceId: origin.provinceId,
        shipsFromProvinceName: origin.provinceName,
      },
    };

    try {
      localStorage.setItem("kairo-user", JSON.stringify(updatedUser));
    } catch (error) {
      console.error("Unable to save seller origin.", error);
      throw new Error("We couldn't save the seller origin in this browser.");
    }

    setUser(updatedUser);
  }

  function submitProductReview(productId: number, rating: number, comment: string) {
    if (!user) return;
    const userId = user.id ?? 1;
    setProductReviews((current) => [
      {
        id: Date.now(),
        productId,
        userId,
        userName: user.name,
        rating,
        comment,
        createdAt: new Date().toISOString(),
      },
      ...current,
    ]);
  }

  function backToStore() {
    setAccountOpen(false);
    setSellerCenterOpen(false);
    setStoryPageOpen(false);
    setShopProfile(null);
    setProductsPageOpen(false);
    window.scrollTo(0, 0);
  }

  function openProductsPage() {
    setAccountOpen(false);
    setSellerCenterOpen(false);
    setStoryPageOpen(false);
    setShopProfile(null);
    setCategory(ALL_CATEGORIES_FILTER);
    setSearch("");
    setProductsPageOpen(true);
    window.scrollTo(0, 0);
  }

  function navigateToShop() {
    setAccountOpen(false);
    setSellerCenterOpen(false);
    setStoryPageOpen(false);
    setShopProfile(null);
    setProductsPageOpen(false);
    window.requestAnimationFrame(() => {
      document.getElementById("shop")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  return (
    <div className="app-shell">
      <SiteHeader
        category={category}
        categories={categories}
        categoriesLoading={categoriesLoading}
        cartCount={cartCount}
        onCategoryChange={setCategory}
        onOpenCart={() => setCartOpen(true)}
        onOpenAccount={openAccount}
        onOpenSellerCenter={openSellerCenter}
        onOpenStory={openStoryPage}
        onOpenSignIn={() => setAuthOpen(true)}
        onNavigateShop={navigateToShop}
        onSearchChange={setSearch}
        onSignOut={signOut}
        search={search}
        user={user}
      />
      {categoriesError && (
        <p className="master-data-error" role="alert">
          Product categories could not be loaded: {categoriesError}
        </p>
      )}
      <main>
        {accountOpen && user ? (
          <AccountPage
            user={user}
            products={products}
            productReviews={productReviews}
            onBackToStore={backToStore}
            onSaveProfile={saveAccountProfile}
            onSubmitReview={submitProductReview}
          />
        ) : sellerCenterOpen ? (
          <SellerCenterPage
            user={user}
            onBackToStore={backToStore}
            onOpenSignIn={() => setAuthOpen(true)}
            onSaveSellerOrigin={saveSellerOrigin}
            categories={categories}
            categoriesLoading={categoriesLoading}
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
        ) : productsPageOpen ? (
          <ProductsPage
            onAddToCart={addToCart}
            onBackToStore={backToStore}
            onClearFilters={() => {
              setSearch("");
              setCategory(ALL_CATEGORIES_FILTER);
            }}
            onSelectProduct={setSelected}
            products={filteredProducts}
          />
        ) : (
          <>
            <HeroSection onNavigateShop={navigateToShop} onSelectProduct={setSelected} />
            <BenefitsTicker />
            <ShopByCategorySection
              onSelectCategory={(selectedCategory) => {
                setCategory(selectedCategory);
                setSearch("");
                navigateToShop();
              }}
            />
            <ProductCatalog
              category={category}
              categories={categories}
              categoriesLoading={categoriesLoading}
              filteredProducts={filteredProducts}
              onAddToCart={addToCart}
              onCategoryChange={setCategory}
              onClearFilters={() => {
                setSearch("");
                setCategory(ALL_CATEGORIES_FILTER);
              }}
              onSelectProduct={setSelected}
              onViewAllProducts={openProductsPage}
            />
            <HeroOfTheWeekSection onOpenShop={openSellerShop} />
            <CurationSection />
            <StorySection onReadStory={openStoryPage} />
            <SellerInvitationSection onOpenSellerCenter={openSellerCenter} />
          </>
        )}
      </main>
      <SiteFooter onNavigateShop={navigateToShop} onOpenStory={openStoryPage} />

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
          reviews={productReviews
            .filter((review) => review.productId === selected.id)
            .sort((left, right) => right.createdAt.localeCompare(left.createdAt))}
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
