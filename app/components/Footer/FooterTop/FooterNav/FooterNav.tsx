import React from "react";
import NavLinkElem from "~/components/NavLinkElem";
import { Place } from "~/components/NavLinkElem/NavLinkElem.types";

import "./FooterNav.css";

export default function FooterNav() {
  return (
    <div className="footer__nav-block">
      <span className="footer__brand">Sushi-GO</span>
      <NavLinkElem place={Place.FOOTER} classContainer="footer__nav" />
    </div>
  );
}
