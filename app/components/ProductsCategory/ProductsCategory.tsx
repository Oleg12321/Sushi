import { getByCategory } from "~/utils/products.utils";
import type { MainSectionCategoryProps } from "./ProductsCategory.types";
import ProductCategoryItem from "./ProductCategoryItem/ProductCategoryItem";
import "./ProductsCategory.css";

export default function ProductsCategory({
  product,
  category,
  animationKey,
}: MainSectionCategoryProps) {
  const listProducts = category ? getByCategory(product, category) : product;

  return (
    <div key={animationKey} className="category-section__wrapper">
      <ul className="category-section__list">
        {listProducts.map((item, idx) => (
          <ProductCategoryItem key={`${item.id}-${idx}`} {...item} />
        ))}
      </ul>
    </div>
  );
}
