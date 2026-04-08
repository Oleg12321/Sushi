import "./MiddleBar.css";
import { FaPhoneAlt } from "react-icons/fa";
import Logo from "~/components/Logo/Logo";
import HeaderInfo from "../HeaderInfo/HeaderInfo";

import BtnLogIn from "~/components/BtnLogIn/BtnLogIn";
import { headerInfoData } from "../HeaderInfoData";
export default function MiddleBar() {
  return (
    <div className="header__middle">
      <Logo
        srcLogo="https://sushi-go.com.ua/image/catalog/%D0%BB%D0%BE%D0%B3%D0%BE/horizontal-logo-25x61.png"
        classLogo="header__main-logo"
        classNavLinkLogo="header__main-logo-link"
      />

      <HeaderInfo headerInfoData={headerInfoData} />

      <div className="header__contacts">
        <FaPhoneAlt size={30} className="header__phone-icon" />

        <div className="header__phone-block">
          <a href="tel:+380800201010" className="header__phone-number">
            0800201010
          </a>
          <span className="header__phone-note">Дзвінки безкоштовні</span>
        </div>
      </div>

      <BtnLogIn />
    </div>
  );
}
