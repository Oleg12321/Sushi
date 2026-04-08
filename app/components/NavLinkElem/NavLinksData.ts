import { Place, type NavLinkElemProps } from "./NavLinkElem.types";

export const linkElement: NavLinkElemProps[] = [
  {
    to: "/public-offer",
    className: "footer__top-link footer__other-link",
    textLink: "Договір публічної оферти",
    place: [Place.FOOTER, Place.OTHER],
  },
  {
    to: "/privacy",
    className: "footer__top-link",
    textLink: "Політика конфіденційності",
    place: [Place.FOOTER],
  },
  {
    to: "/sitemap",
    className: "footer__other-link",
    textLink: "Карта сайту",
    place: [Place.OTHER],
  },
  {
    to: "/about",
    className: "header__top-link footer__top-link",
    textLink: "Про нас",
    place: [Place.HEADER, Place.FOOTER],
  },
  {
    to: "/delivery",
    className: "header__top-link footer__top-link",
    textLink: "Доставка та оплата",
    place: [Place.HEADER, Place.FOOTER],
  },
];
