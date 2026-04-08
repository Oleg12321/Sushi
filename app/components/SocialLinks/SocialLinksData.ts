import type { SocialLink } from "./SocialLinks.types";
import { SlSocialFacebook, SlSocialInstagram } from "react-icons/sl";

export const socialLinksData: SocialLink[] = [
  {
    link: "https://www.instagram.com/sushii.go?igsh=NHU0ZW12bmlnMmlk",
    IconSocial: SlSocialInstagram,
    altImage: "instagram",
    sizeIcon: 18,
  },
  {
    link: "https://sushi-go.com.ua/#1",
    IconSocial: SlSocialFacebook,
    altImage: "facebook",
    sizeIcon: 18,
  },
];
