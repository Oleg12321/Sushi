import React from "react";
import type { PrivacyListItem } from "../PrivacySection.types";
import { linkify } from "../../PublicOffer/helpers/linkify";

export default function PrivacyItem({ subtitle, paragraphs }: PrivacyListItem) {
  return (
    <div className="privacy__item">
      {subtitle && <h3 className="privacy__item-subtitle">{subtitle}</h3>}
      {typeof paragraphs === "string" ? (
        <p className="privacy__paragraph">{paragraphs}</p>
      ) : (
        paragraphs.map((text, idx) => (
          <p key={`${text}-${idx}`} className="privacy__paragraph">
            {linkify(text)}
          </p>
        ))
      )}
    </div>
  );
}
