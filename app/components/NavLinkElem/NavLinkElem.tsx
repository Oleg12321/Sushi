import { NavLink } from "react-router";
import { type PlaceLink } from "./NavLinkElem.types";
import { linkElement } from "./NavLinksData";

export default function NavLinkElem({ place, classContainer }: PlaceLink) {
  return (
    <nav className={classContainer}>
      {linkElement
        .filter((link) => link.place?.includes(place))
        .map(({ to, className, textLink }) => (
          <NavLink key={to} to={to} className={className}>
            {textLink}
          </NavLink>
        ))}
    </nav>
  );
}
