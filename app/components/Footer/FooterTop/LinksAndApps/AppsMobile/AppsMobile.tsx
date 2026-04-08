import type { AppsLinksProps } from "../../../LinksAndApps.types";
import "./AppsMobile.css";
export default function AppsMobile({ appsLinksData }: AppsLinksProps) {
  return (
    <div className="footer__apps-list">
      {appsLinksData.map(({ appLink, appLinkImg }) => (
        <a key={appLink} href={appLink} className="footer__apps-image-link">
          <img
            src={appLinkImg}
            alt="app link"
            className="footer__apps-image"
            referrerPolicy="no-referrer"
          />
        </a>
      ))}
    </div>
  );
}
