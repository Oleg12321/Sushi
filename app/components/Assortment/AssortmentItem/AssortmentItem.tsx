import React from "react";
import type { AssortmentItem } from "../Assortment.types";
import { NavLink } from "react-router";

export default function AssortmentItem({ navLink, text }: AssortmentItem) {
  return <NavLink to={navLink}>{text}</NavLink>;
}
