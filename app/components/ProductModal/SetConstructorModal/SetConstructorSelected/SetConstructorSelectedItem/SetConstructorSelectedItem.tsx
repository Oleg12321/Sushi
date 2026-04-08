import type { SetConstructorSelectedItemProps } from "../../SetConstructorModal.types";
import "./SetConstructorSelectedItem.css";

export default function SetConstructorSelectedItem({
  product,
  isActive,
  onChangeClick,
}: SetConstructorSelectedItemProps) {
  return (
    <li
      className={`constructor-selected__item ${isActive ? "constructor-selected__item--active" : ""}`}
    >
      <img
        src={product.image}
        alt={product.name}
        referrerPolicy="no-referrer"
      />
      <div className="constructor-selected__info">
        <span className="constructor-selected__name">{product.name}</span>
        <span className="constructor-selected__description">
          {product.description}
        </span>
        <span className="constructor-selected__item-price">
          {product.price} грн
        </span>
      </div>
      <button className="constructor-selected__change" onClick={onChangeClick}>
        Змінити
      </button>
    </li>
  );
}
