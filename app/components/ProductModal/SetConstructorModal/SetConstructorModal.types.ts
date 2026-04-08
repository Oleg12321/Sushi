import type { Product } from "~/types/product.types";

export interface SetConstructorModalProps {
  product: Product;
  allProducts: Product[];
  onClose: () => void;
}
export interface SetConstructorSelectedProps {
  title: string;
  description: string;
  selectedItems: Product[];
  activeSlot: number | null;
  totalPrice: number;
  discountedPrice: number;
  onSlotClick: (idx: number) => void;
}
export interface SetConstructorGridProps {
  products: Product[];
  activeSlot: number | null;
  onItemClick: (product: Product) => void;
}
export interface SetConstructorGridItemProps {
  product: Product;
  isSelecting: boolean;
  onClick: () => void;
}
export interface SetConstructorSelectedItemProps {
  product: Product;
  isActive: boolean;
  onChangeClick: () => void;
}
