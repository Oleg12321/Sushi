import type { CategorySectionData } from "./home.types";

export const categorySections: CategorySectionData[] = [
  {
    category: "",
    title: "Акційні пропозиції",
    sectionId: "promo__section",
    usePromo: true,
  },
  {
    category: "sushi",
    title: "Суші",
    sectionId: "sushi__section",
    showFilters: true,
  },
  {
    category: "sets",
    title: "Сети",
    sectionId: "sets__section",
  },
  {
    category: "burgers",
    title: "Суші-бургери",
    sectionId: "burgers__section",
  },
  {
    category: "snacks",
    title: "Нагетси і Соуси",
    sectionId: "snacks__section",
  },
  {
    category: "drinks",
    title: "Напої",
    sectionId: "drinks__section",
  },
];
