export interface CategoryFiltersProps {
  subcategories: string[];
  active: string | null;
  onChange: (subcategory: string | null) => void;
}
