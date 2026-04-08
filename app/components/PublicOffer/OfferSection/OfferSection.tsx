import type { OfferSectionProps } from "../PublicOffer.types";
import OfferList from "../OfferList/OfferList";
import OfferParagraph from "../OfferParagraph/OfferParagraph";
import OfferTermsOrFopList from "../OfferTermsOrFopList/OfferTermsOrFopList";

export default function OfferSection({ section, isFirst }: OfferSectionProps) {
  return (
    <div className="offer__section">
      <h2
        className={`offer__title-point ${isFirst ? "offer__title-first" : ""}`}
      >
        {section.title}
      </h2>

      {section.blocks.map((block, index) => {
        switch (block.type) {
          case "paragraph":
            return (
              <OfferParagraph
                key={index}
                number={block.number}
                text={block.text}
              />
            );

          case "list":
            return (
              <OfferList
                key={index}
                ordered={block.ordered}
                items={block.items}
              />
            );

          case "note":
            return (
              <div key={index} className="offer__note">
                <OfferTermsOrFopList
                  title={block.item.title}
                  text={block.item.text}
                />
              </div>
            );

          case "terms":
          case "fopList":
            return (
              <div key={index} className="offer__terms-fop">
                {block.items.map((item, i) => (
                  <OfferTermsOrFopList key={i} {...item} />
                ))}
              </div>
            );

          default:
            return null;
        }
      })}
    </div>
  );
}
