import PromotionPage from "~/components/PromotionPage/PromotionPage";
import { setWeekData } from "./SetWeek.content";
import "./SetWeek.css";
export default function SetWeek() {
  const { setWeekUrl, alt, title } = setWeekData;
  return (
    <div className="set-week">
      <PromotionPage imageUrl={setWeekUrl} alt={alt} title={title} />
    </div>
  );
}
