import React from "react";
import type { AppsLinksProps } from "../../LinksAndApps.types";
import "./LinksAndApps.css";
import AppsMobile from "./AppsMobile/AppsMobile";
import { appsData } from "../../LinksAndAppsData";

export default function LinksAndApps() {
  return (
    <div className="footer__contacts">
      <a href="tel:+0800201010" className="footer__phone">
        0800201010
      </a>

      <div className="footer__apps">
        <span className="footer__apps-title">Завантажуй додаток:</span>

        <AppsMobile appsLinksData={appsData} />
      </div>
    </div>
  );
}
