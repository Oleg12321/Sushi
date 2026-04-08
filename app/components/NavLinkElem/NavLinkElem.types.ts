export enum Place {
  HEADER = "header",
  FOOTER = "footer",
  OTHER = "otherLink",
}

export interface NavLinkElemProps {
  to: string;
  className?: string;
  textLink: string;
  place?: Place[];
}
export interface PlaceLink {
  place: Place;
  classContainer?: string;
}
