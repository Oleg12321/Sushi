import React from "react";
import FooterNav from "./FooterNav/FooterNav";
import LinksAndApps from "./LinksAndApps/LinksAndApps";

import "./FooterTop.css";

export default function FooterTop() {
  return (
    <div className="footer__nav-content">
      <FooterNav />
      <LinksAndApps />
    </div>
  );
}
