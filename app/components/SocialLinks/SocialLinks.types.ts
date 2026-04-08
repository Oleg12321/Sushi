import type { IconType } from "react-icons";

export interface SocialLink {
  link: string;
  IconSocial: IconType;
  altImage: string;
  sizeIcon: number;
}
export interface SocialLinkProps {
  socialLinks: SocialLink[];
}
