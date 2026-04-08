import AboutUsAdvantages from "./AboutUsAdvantages/AboutUsAdvantages";
import { advantagesData } from "./AboutUsAdvantagesData";
import AboutUsDescription from "./AboutUsDescription/AboutUsDescription";
import "./AboutUs.css";
export default function AboutUs() {
  return (
    <section className="about">
      <div className="about__container container">
        <h1 className="about__title">Про нас</h1>

        <AboutUsDescription />
        <AboutUsAdvantages advantages={advantagesData} />
      </div>
    </section>
  );
}
