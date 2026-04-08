import PromotionPage from "~/components/PromotionPage/PromotionPage";
import { pickupDiscountData } from "./PickupDiscount.content";
import "./PickupDiscount.css";
export default function PickupDiscount() {
  const { pickupDiscountUrl, alt, title, address } = pickupDiscountData;
  return (
    <PromotionPage imageUrl={pickupDiscountUrl} alt={alt} title={title}>
      <p className="pickup-discount__address">{address}</p>
    </PromotionPage>
  );
}
