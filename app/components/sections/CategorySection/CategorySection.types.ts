import type { Product } from "~/types/product.types";

export interface CategorySectionProps {
  products: Product[];
  category: string;
  title: string;
  sectionId: string;
  showFilters?: boolean;
}
