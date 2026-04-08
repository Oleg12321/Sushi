import NavLinkElem from "~/components/NavLinkElem";
import "./FooterBottom.css";
import { Place } from "~/components/NavLinkElem/NavLinkElem.types";
import SocialLinks from "~/components/SocialLinks/SocialLinks";
import { socialLinksData } from "~/components/SocialLinks/SocialLinksData";

export default function FooterBottom() {
  return (
    <div className="footer__bottom">
      <div className="footer__bottom-info">
        <span className="footer__copyright">Sushi-GO © 2026</span>
        <NavLinkElem place={Place.OTHER} classContainer="footer__bottom-nav" />
      </div>
      <SocialLinks socialLinks={socialLinksData} />
    </div>
  );
}
