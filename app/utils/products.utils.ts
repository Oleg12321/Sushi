import type { AssortmentListType } from "~/components/Assortment";
import type { Product } from "../types/product.types";

export const getPromos = (products: Product[]) =>
  products.filter((p) => p.isPromo);

export const getByCategory = (products: Product[], category: string) =>
  products.filter((p) => p.category === category);

export const getBySubcategory = (products: Product[], subcategory: string) =>
  products.filter((p) => p.subcategory === subcategory);

export const groupByCategory = (products: Product[]) =>
  products.reduce(
    (acc, p) => {
      if (!acc[p.category]) acc[p.category] = [];
      acc[p.category].push(p);
      return acc;
    },
    {} as Record<string, Product[]>,
  );

export const productsToAssortment = (
  products: Product[],
  titles: Record<string, string>,
): AssortmentListType[] => {
  const grouped = groupByCategory(products);

  return Object.entries(grouped).map(([category, items]) => ({
    title: titles[category] ?? category,
    items: items.map((p) => ({
      navLink: `/products/${p.id}`,
      text: p.name,
    })),
  }));
};
