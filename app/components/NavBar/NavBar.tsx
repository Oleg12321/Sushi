import React, { useEffect, useState } from "react";
import "./NavBar.css";
import Logo from "../Logo/Logo";
import HeaderNavLinks from "./HeaderNavLinks/HeaderNavLinks";

import BtnOpenBasket from "../BtnOpenBasket/BtnOpenBasket";
import { headerNavBarList } from "./HeaderNavLinksData";

export default function NavBar() {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 176);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className={isScrolled ? "navbar fixed" : "navbar"}>
      <div className="container navbar__container">
        <div className="header__nav">
          <Logo
            srcLogo="https://sushi-go.com.ua/image/catalog/%D1%84%D0%B0%D0%B2%D1%96%D0%BA%D0%BE%D0%BD-3.png"
            classLogo="header__nav-logo"
            classNavLinkLogo="header__nav-logo-navbar"
          />

          <HeaderNavLinks headerNavBarData={headerNavBarList} />
        </div>

        <BtnOpenBasket />
      </div>
    </div>
  );
}
