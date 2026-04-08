import React from "react";
import type { AssortmentListType } from "../Assortment.types";
import AssortmentItem from "../AssortmentItem/AssortmentItem";

export default function AssortmentList({ title, items }: AssortmentListType) {
  return (
    <li>
      <h3>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={`${item.navLink}-${title}`}>
            <AssortmentItem {...item} />
          </li>
        ))}
      </ul>
    </li>
  );
}
