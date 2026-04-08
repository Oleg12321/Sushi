import OfferSection from "./OfferSection/OfferSection";
import { publicOfferContent } from "./PublicOffer.content";

import "./PublicOffer.css";
export default function PublicOffer() {
  return (
    <div className="offer">
      <div className="offer__container container">
        <h1 className="offer__title">Договір публічної оферти</h1>
        <div className="offer__container-content">
          {publicOfferContent.map((section, indx) => (
            <OfferSection
              key={section.title}
              section={section}
              isFirst={indx === 0}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
