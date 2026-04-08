import React from "react";
import { NavLink } from "react-router";
import type { LogoProps } from "./Logo.types";

export default function Logo({
  srcLogo,
  classLogo,
  classNavLinkLogo,
}: LogoProps) {
  return (
    <NavLink to="/" className={classNavLinkLogo}>
      <img
        className={`${classLogo}`}
        src={srcLogo}
        alt="logo"
        referrerPolicy="no-referrer"
      />
    </NavLink>
  );
}
