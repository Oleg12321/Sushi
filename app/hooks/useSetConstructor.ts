import { useState } from "react";
import type { Product } from "~/types/product.types";

export function useSetConstructor(product: Product, allProducts: Product[]) {
  const [activeSlot, setActiveSlot] = useState<number | null>(null);

  const [selectedItems, setSelectedItems] = useState<Product[]>(() => {
    const defaultIds = product.defaultItems ?? [];
    return defaultIds
      .map((id) => allProducts.find((p) => p.id === id))
      .filter((p): p is Product => p !== undefined);
  });

  const totalPrice = selectedItems.reduce((sum, p) => sum + p.price, 0);
  const discountedPrice = Math.round(totalPrice * 0.9);

  const handleSlotClick = (idx: number) => setActiveSlot(idx);

  const handleGridItemClick = (p: Product) => {
    if (activeSlot === null) return;
    setSelectedItems((prev) => {
      const next = [...prev];
      next[activeSlot] = p;
      return next;
    });
    setActiveSlot(null);
  };

  return {
    activeSlot,
    selectedItems,
    totalPrice,
    discountedPrice,
    handleSlotClick,
    handleGridItemClick,
  };
}
