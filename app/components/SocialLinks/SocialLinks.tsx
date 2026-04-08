import type { SocialLinkProps } from "./SocialLinks.types";
import "./SocialLinks.css";
export default function SocialLinks({ socialLinks }: SocialLinkProps) {
  return (
    <div className="footer__bottom-social">
      {socialLinks.map(({ link, IconSocial, altImage, sizeIcon }) => (
        <a key={altImage} href={link} className="footer__social-link">
          <IconSocial size={sizeIcon} />
        </a>
      ))}
    </div>
  );
}
