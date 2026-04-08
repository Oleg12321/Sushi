import type { Product } from "~/types/product.types";

export interface ProductModalProps {
  product: Product;
  onClose: () => void;
}
