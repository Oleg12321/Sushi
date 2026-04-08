import { useState } from "react";

import { getByCategory, getBySubcategory } from "~/utils/products.utils";

import "./CategorySection.css";
import SubCategoryFilters from "~/components/SubCategoryFilters/SubCategoryFilters";
import ProductsCategory from "~/components/ProductsCategory/ProductsCategory";
import type { CategorySectionProps } from "./CategorySection.types";

export default function CategorySection({
  products,
  category,
  title,
  sectionId,
  showFilters = false,
}: CategorySectionProps) {
  const [activeSubcategory, setActiveSubcategory] = useState<string | null>(
    null,
  );

  const categoryProducts = category
    ? getByCategory(products, category)
    : products;

  const subcategories = showFilters
    ? [
        ...new Set(
          categoryProducts
            .map((p) => p.subcategory)
            .filter((s): s is string => s !== null),
        ),
      ]
    : [];

  const filteredProducts = activeSubcategory
    ? getBySubcategory(categoryProducts, activeSubcategory)
    : categoryProducts;

  return (
    <section id={sectionId} className="category-section">
      <div className="category-section__header">
        <h2 className="category-section__title">{title}</h2>
        {showFilters && subcategories.length > 0 && (
          <SubCategoryFilters
            subcategories={subcategories}
            active={activeSubcategory}
            onChange={setActiveSubcategory}
          />
        )}
      </div>
      <ProductsCategory
        product={filteredProducts}
        animationKey={activeSubcategory ?? "all"}
      />
    </section>
  );
}
