import type { PrivacyBlock } from "../PrivacySection.types";
import PrivacyItem from "../PrivacyItem/PrivacyItem";

export default function PrivacyBlock({ title, items, isFirst }: PrivacyBlock) {
  return (
    <div className="privacy__block">
      <h2
        className={`privacy__block-title ${isFirst ? "privacy__title-first" : ""}`}
      >
        {title}
      </h2>

      <div className="privacy__block-content">
        {items.map((item, idx) => (
          <PrivacyItem
            key={`${title}-${item.subtitle ?? "no-subtitle"}-${idx}`}
            {...item}
          />
        ))}
      </div>
    </div>
  );
}
