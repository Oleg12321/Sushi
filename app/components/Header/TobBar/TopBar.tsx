import { NavLink } from "react-router";
import "./TopBar.css";
import Logo from "~/components/Logo/Logo";
import NavLinkElem from "~/components/NavLinkElem";
import { Place } from "~/components/NavLinkElem/NavLinkElem.types";

export default function TopBar() {
  return (
    <div className="header__top">
      <Logo
        srcLogo="https://sushi-go.com.ua/image/catalog/%D1%84%D0%B0%D0%B2%D1%96%D0%BA%D0%BE%D0%BD-3.png"
        classLogo="header__icon-logo"
        classNavLinkLogo="header__icon-logo-link"
      />

      <NavLinkElem place={Place.HEADER} classContainer="header__top-links" />
    </div>
  );
}
