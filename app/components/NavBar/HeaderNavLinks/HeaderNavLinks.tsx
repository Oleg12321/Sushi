import React from "react";
import type { HeaderNavBarProps } from "../HeaderNavLinks.types";
import { NavLink, useLocation } from "react-router";

export default function HeaderNavLinks({
  headerNavBarData,
}: HeaderNavBarProps) {
  const location = useLocation();
  const isHome = location.pathname === "/";
  return (
    <div className="header__nav-links">
      {headerNavBarData.map(({ linkProducts, linkProductsText }) => {
        const fragment = linkProducts.startsWith("#")
          ? linkProducts
          : `#${linkProducts}`;
        const to = isHome ? fragment : `/${fragment}`;
        return (
          <NavLink key={fragment} to={to} className="header__nav-link">
            {linkProductsText}
          </NavLink>
        );
      })}
    </div>
  );
}
