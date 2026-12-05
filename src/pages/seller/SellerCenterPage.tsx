import "./SellerCenter.css";
import type { User } from "../../types";
import { SellerDashboardPage } from "./SellerDashboardPage";
import { SellerOnboardingPage } from "./SellerOnboardingPage";

type SellerCenterPageProps = {
  onBackToStore: () => void;
  onOpenSignIn: () => void;
  user: User | null;
};

function isSeller(user: User | null) {
  if (!user) return false;
  const role = String(user.role ?? "").toLowerCase();
  return role === "2" || role === "seller" || Boolean(user.seller);
}

export function SellerCenterPage({ onBackToStore, onOpenSignIn, user }: SellerCenterPageProps) {
  if (user && isSeller(user)) {
    return <SellerDashboardPage user={user} onBackToStore={onBackToStore} />;
  }

  return (
    <SellerOnboardingPage user={user} onBackToStore={onBackToStore} onOpenSignIn={onOpenSignIn} />
  );
}
