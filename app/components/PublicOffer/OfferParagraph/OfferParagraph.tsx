import React from "react";
import type { OfferParagraphProps } from "../PublicOffer.types";
import { linkify } from "../helpers/linkify";

export default function OfferParagraph({ number, text }: OfferParagraphProps) {
  return (
    <p className="offer__paragraph">
      {number && <strong className="offer__number">{number}. </strong>}
      {linkify(text)}
    </p>
  );
}
