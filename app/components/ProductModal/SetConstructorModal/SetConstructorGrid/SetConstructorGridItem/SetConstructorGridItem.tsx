import type { SetConstructorGridItemProps } from "../../SetConstructorModal.types";

export default function SetConstructorGridItem({
  product,
  isSelecting,
  onClick,
}: SetConstructorGridItemProps) {
  return (
    <li
      className={`constructor-grid__item ${isSelecting ? "constructor-grid__item--selectable" : ""}`}
      onClick={onClick}
    >
      <img
        src={product.image}
        alt={product.name}
        referrerPolicy="no-referrer"
      />
      <span className="constructor-grid__name">{product.name}</span>
      <span className="constructor-grid__price">{product.price} грн</span>
    </li>
  );
}
