import type { Product } from "~/types/product.types";

export interface MainSectionCategoryProps {
  product: Product[];
  category?: string;
  animationKey?: string;
}
