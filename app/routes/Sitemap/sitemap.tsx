import { productsApi } from "~/api/products.api";
import { groupByCategory, productsToAssortment } from "~/utils/products.utils";
import "../../components/Assortment/Assortment.css";
import type { Route } from "../../+types/root";
import {
  assortmentData,
  assortmentTitles,
} from "~/components/Assortment/Assortment.content";
import Assortment, { type AssortmentLoaderData } from "~/components/Assortment";

export async function loader() {
  const products = await productsApi.getAll();
  return { products, staticData: assortmentData };
}

export default function SiteMap({ loaderData }: Route.ComponentProps) {
  const { products, staticData } =
    loaderData as unknown as AssortmentLoaderData;

  const allData = [
    ...productsToAssortment(products, assortmentTitles),
    ...staticData,
  ];

  return (
    <section className="assortment">
      <h1>Карта сайту</h1>
      <Assortment data={allData} />
    </section>
  );
}
