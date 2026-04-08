export interface Product {
  id: string | undefined;
  name: string;
  price: number;
  weight: string;
  image: string;
  category: string;
  subcategory: string;
  isPromo: boolean;
  description: string;
  oldPrice: number;
  discount: string;
  discountType: string;
  constructorType?: "set" | "fila" | null;
  defaultItems?: string[];
}

// Omit — прибрати поля (для POST запиту — id генерує сервер)
export type CreateProduct = Omit<Product, "id">;
// результат: { name: string; price: number; image: string }

// Pick — вибрати тільки потрібні поля
export type ProductPreview = Pick<Product, "id" | "name" | "price">;
// результат: { id: string; name: string; price: number }

export interface LoaderData {
  product: Product;
}
export interface MainSectionProps {
  products: Product[];
}
