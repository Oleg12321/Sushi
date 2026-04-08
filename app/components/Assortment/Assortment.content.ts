import type { AssortmentListType } from "./Assortment.types";

export const assortmentData: AssortmentListType[] = [
  {
    title: "Інформація",
    items: [
      { navLink: "/public-offer", text: "Договір публічної оферти" },
      { navLink: "/privacy", text: "Політика конфіденційності" },
      { navLink: "/about", text: "Про нас Sushi Go" },
      { navLink: "/delivery", text: "Доставка та оплата Львів" },
      { navLink: "/contact-us", text: "Зворотній зв'язок" },
    ],
  },
];

export const assortmentTitles: Record<string, string> = {
  sushi: "Суші",
  sets: "Сети",
  burgers: "Суші-бургери",
  snacks: "Нагетси",
  drinks: "Напої",
  info: "Інформація",
};
