import SetConstructorGridItem from "./SetConstructorGridItem/SetConstructorGridItem";
import "./SetConstructorGrid.css";
import type { SetConstructorGridProps } from "../SetConstructorModal.types";

export default function SetConstructorGrid({
  products,
  activeSlot,
  onItemClick,
}: SetConstructorGridProps) {
  return (
    <div className="constructor-grid">
      <ul className="constructor-grid__list">
        {products.map((p) => (
          <SetConstructorGridItem
            key={p.id}
            product={p}
            isSelecting={activeSlot !== null}
            onClick={() => onItemClick(p)}
          />
        ))}
      </ul>
    </div>
  );
}
