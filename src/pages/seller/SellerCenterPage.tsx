import "./SellerCenter.css";
import type { SellerOrigin, User } from "../../types";
import { SellerDashboardPage } from "./SellerDashboardPage";
import { SellerOnboardingPage } from "./SellerOnboardingPage";

type SellerCenterPageProps = {
  onBackToStore: () => void;
  onOpenSignIn: () => void;
  onSaveSellerOrigin: (origin: SellerOrigin) => void;
  user: User | null;
};

function isSeller(user: User | null) {
  if (!user) return false;
  const role = String(user.role ?? "").toLowerCase();
  return role === "2" || role === "seller" || Boolean(user.seller);
}

export function SellerCenterPage({
  onBackToStore,
  onOpenSignIn,
  onSaveSellerOrigin,
  user,
}: SellerCenterPageProps) {
  if (user && isSeller(user)) {
    return (
      <SellerDashboardPage
        user={user}
        onBackToStore={onBackToStore}
        onSaveSellerOrigin={onSaveSellerOrigin}
      />
    );
  }

  return (
    <SellerOnboardingPage user={user} onBackToStore={onBackToStore} onOpenSignIn={onOpenSignIn} />
  );
}
