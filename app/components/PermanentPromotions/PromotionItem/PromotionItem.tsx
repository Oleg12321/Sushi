import React from "react";
import type Promotions from "../PermanentPromotions.types";
import { NavLink } from "react-router";

export default function PromotionItem({ navLink, titleImg, alt }: Promotions) {
  return (
    <NavLink to={navLink} className="promotions__item">
      <img
        src={titleImg}
        alt={alt}
        className="promotions__image"
        referrerPolicy="no-referrer"
      />
    </NavLink>
  );
}
