export type OfferBlock =
  | { type: "paragraph"; number?: string; text: string }
  | { type: "list"; ordered?: boolean; items: ListItem[] }
  | { type: "note"; item: OfferNoteOrTermsOrFopList }
  | { type: "terms"; items: OfferNoteOrTermsOrFopList[] }
  | { type: "fopList"; items: OfferNoteOrTermsOrFopList[] };

export type ListItem =
  | string
  | { text: string; sublist?: { ordered?: boolean; items: string[] } };

export interface OfferSection {
  title: string;
  blocks: OfferBlock[];
}
export interface OfferSectionProps {
  section: OfferSection;
  isFirst?: boolean;
}

export interface OfferListProps {
  ordered?: boolean;
  items: ListItem[];
}

export interface OfferParagraphProps {
  number?: string;
  text: string;
}
export interface OfferNoteOrTermsOrFopList {
  classContainerFop?: string;
  title: string;
  text: string;
}
