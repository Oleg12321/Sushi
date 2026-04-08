import type { Product } from "~/types/product.types";

export interface AssortmentListType {
  title?: string;
  items: AssortmentItem[];
}
export interface AssortmentItem {
  navLink: string;
  text: string;
}
export interface AssortmentDataProps {
  data: AssortmentListType[];
}
export interface AssortmentLoaderData {
  products: Product[];
  staticData: AssortmentListType[];
}
