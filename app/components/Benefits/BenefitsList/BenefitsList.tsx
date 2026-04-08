import type { BenefitsList as BenefitsListType } from "../Benefits.types";

export default function BenefitsListBlock({
  listTitle,
  item,
}: BenefitsListType) {
  return (
    <div>
      {listTitle && <p className="benefits__text">{listTitle}</p>}
      <ul className="benefits__list">
        {item.map((li) => (
          <li key={li} className="benefits__list-item">
            {li}
          </li>
        ))}
      </ul>
    </div>
  );
}
