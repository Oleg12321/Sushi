import React from "react";
import type { StreetListProps } from "./StreetList.types";
import "./StreetList.css";

export default function StreetList({
  streets,
  selectedStreet,
  onSelectStreet,
  setShowList,
}: StreetListProps) {
  return (
    <ul className="street-search__list">
      {streets.map((s) => (
        <li
          key={s.name}
          className={selectedStreet?.name === s.name ? "selected" : undefined}
          onClick={(e) => {
            e.preventDefault();
            onSelectStreet(s);
            setShowList(false);
          }}
        >
          {s.name}
        </li>
      ))}
    </ul>
  );
}
