import { getByCategory } from "~/utils/products.utils";
import SetConstructorGrid from "./SetConstructorGrid/SetConstructorGrid";
import SetConstructorSelected from "./SetConstructorSelected/SetConstructorSelected";
import { useSetConstructor } from "../../../hooks/useSetConstructor";
import { useModalClose } from "~/hooks/useModalClose";
import type { SetConstructorModalProps } from "./SetConstructorModal.types";
import "./SetConstructorModal.css";

export default function SetConstructorModal({
  product,
  allProducts,
  onClose,
}: SetConstructorModalProps) {
  const sushiProducts = getByCategory(allProducts, "sushi");

  const {
    activeSlot,
    selectedItems,
    totalPrice,
    discountedPrice,
    handleSlotClick,
    handleGridItemClick,
  } = useSetConstructor(product, allProducts);

  useModalClose(onClose);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="set-constructor" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" onClick={onClose}>
          ✕
        </button>

        <SetConstructorGrid
          products={sushiProducts}
          activeSlot={activeSlot}
          onItemClick={handleGridItemClick}
        />

        <SetConstructorSelected
          title={product.name}
          description={product.description}
          selectedItems={selectedItems}
          activeSlot={activeSlot}
          totalPrice={totalPrice}
          discountedPrice={discountedPrice}
          onSlotClick={handleSlotClick}
        />
      </div>
    </div>
  );
}
