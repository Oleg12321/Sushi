import React from "react";
import type { OfferNoteOrTermsOrFopList } from "../PublicOffer.types";
import { linkify } from "../helpers/linkify";

export default function OfferTermsOrFopList({
  classContainerFop,
  title,
  text,
}: OfferNoteOrTermsOrFopList) {
  return (
    <p className={classContainerFop}>
      <strong>{title}</strong>
      {linkify(text)}
    </p>
  );
}
