import PermanentPromotions from "~/components/PermanentPromotions/PermanentPromotions";
import LayoutMainHome from "~/components/layouts/LayoutMainHome";
import { Outlet, useLocation } from "react-router";
import { useEffect } from "react";
import { productsApi } from "~/api/products.api";
import { getPromos } from "~/utils/products.utils";
import type { Product } from "~/types/product.types";
import type { Route } from "./+types/home";
import CategorySection from "~/components/sections/CategorySection/CategorySection";
import { categorySections } from "./home.content";
import Benefits from "~/components/Benefits/Benefits";

export async function loader() {
  const products = await productsApi.getAll();
  return { products };
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const { products } = loaderData as unknown as { products: Product[] };
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  }, [location.hash]);

  const promoProducts = getPromos(products);

  return (
    <main className="home">
      <LayoutMainHome>
        <PermanentPromotions />
        {categorySections.map(
          ({ category, title, sectionId, showFilters, usePromo }) => (
            <CategorySection
              key={sectionId}
              products={usePromo ? promoProducts : products}
              category={category}
              title={title}
              sectionId={sectionId}
              showFilters={showFilters}
            />
          ),
        )}
        <Benefits />
      </LayoutMainHome>

      <Outlet />
    </main>
  );
}
