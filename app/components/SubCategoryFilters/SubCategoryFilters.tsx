import type { CategoryFiltersProps } from "./SubCategoryFilters.types";

export default function SubCategoryFilters({
  subcategories,
  active,
  onChange,
}: CategoryFiltersProps) {
  return (
    <div className="category-filters">
      <button
        className={`category-filters__btn ${!active ? "category-filters__btn--active" : ""}`}
        onClick={() => onChange(null)}
      >
        Всі
      </button>
      {subcategories.map((sub) => (
        <button
          key={sub}
          className={`category-filters__btn ${active === sub ? "category-filters__btn--active" : ""}`}
          onClick={() => onChange(sub)}
        >
          {sub}
        </button>
      ))}
    </div>
  );
}
