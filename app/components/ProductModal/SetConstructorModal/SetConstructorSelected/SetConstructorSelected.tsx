import SetConstructorSelectedItem from "./SetConstructorSelectedItem/SetConstructorSelectedItem";
import "./SetConstructorSelected.css";
import type { SetConstructorSelectedProps } from "../SetConstructorModal.types";

export default function SetConstructorSelected({
  title,
  description,
  selectedItems,
  activeSlot,
  totalPrice,
  discountedPrice,
  onSlotClick,
}: SetConstructorSelectedProps) {
  return (
    <div className="constructor-selected">
      <h2 className="constructor-selected__title">{title}</h2>
      <p className="constructor-selected__description">{description}</p>

      <ul className="constructor-selected__list">
        {selectedItems.map((item, idx) => (
          <SetConstructorSelectedItem
            key={`${item.id}-${idx}`}
            product={item}
            isActive={activeSlot === idx}
            onChangeClick={() => onSlotClick(idx)}
          />
        ))}
      </ul>

      <div className="constructor-selected__footer">
        <div className="constructor-selected__prices">
          <span className="constructor-selected__old-price">
            {totalPrice} грн
          </span>
          <span className="constructor-selected__price">
            {discountedPrice} грн
          </span>
        </div>
        <button className="constructor-selected__button">Купити</button>
      </div>
    </div>
  );
}
