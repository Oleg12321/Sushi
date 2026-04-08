import { useNavigate } from "react-router";
import { productsApi } from "~/api/products.api";
import ProductModal from "~/components/ProductModal/ProductModal";

import type { Product } from "~/types/product.types";
import type { Route } from "./+types/ProductModalPage";
import SetConstructorModal from "~/components/ProductModal/SetConstructorModal/SetConstructorModal";

export async function loader({ params }: Route.LoaderArgs) {
  const [product, allProducts] = await Promise.all([
    productsApi.getById(params.id),
    productsApi.getAll(),
  ]);
  return { product, allProducts };
}

interface LoaderData {
  product: Product;
  allProducts: Product[];
}

export default function ProductModalPage({ loaderData }: Route.ComponentProps) {
  const navigate = useNavigate();
  const { product, allProducts } = loaderData as unknown as LoaderData;

  if (!product) return null;

  const handleClose = () => navigate(-1);

  if (product.constructorType === "set") {
    return (
      <SetConstructorModal
        product={product}
        allProducts={allProducts}
        onClose={handleClose}
      />
    );
  }

  return <ProductModal product={product} onClose={handleClose} />;
}
