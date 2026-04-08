import TopBar from "./TobBar/TopBar";
import MiddleBar from "./MiddleBar/MiddleBar";
import "./Header.css";

export default function Header() {
  return (
    <header className="header">
      <div className="header__container container">
        <TopBar />
        <MiddleBar />
      </div>
    </header>
  );
}
