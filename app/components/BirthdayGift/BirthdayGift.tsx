import PromotionPage from "~/components/PromotionPage/PromotionPage";
import { birthdayGiftData } from "./BirthdayGift.content";
import "./BirthdayGift.css";
export default function BirthdayGift() {
  const { birthdayGiftUrl, alt, title, birthdayGiftRules } = birthdayGiftData;
  return (
    <PromotionPage imageUrl={birthdayGiftUrl} alt={alt} title={title}>
      <div className="birthday-gift__rules">
        {birthdayGiftRules.map((item, idx) => (
          <p className="birthday-gift__rule" key={`${item}-${idx}`}>
            {item}
          </p>
        ))}
      </div>
    </PromotionPage>
  );
}
