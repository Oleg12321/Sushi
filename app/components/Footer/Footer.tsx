import FooterTop from "./FooterTop/FooterTop";
import FooterBottom from "./FooterBottom/FooterBottom";
import "./Footer.css";
export default function Footer() {
  return (
    <footer>
      <div className="container">
        <FooterTop />
        <div className="line-footer" />
        <FooterBottom />
      </div>
    </footer>
  );
}
