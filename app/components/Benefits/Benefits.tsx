import { isList } from "~/utils/benefits.utils";
import { benefitsData } from "./Benefits.content";
import BenefitsListBlock from "./BenefitsList/BenefitsList";
import "./Benefits.css";

export default function Benefits() {
  return (
    <section className="benefits">
      <div className="benefits__container">
        {benefitsData.map((block) => (
          <div key={block.title} className="benefits__block">
            <h2 className={block.classTitle}>{block.title}</h2>
            {block.text?.map((textItem, idx) =>
              isList(textItem) ? (
                <BenefitsListBlock key={idx} {...textItem} />
              ) : (
                <p key={textItem} className="benefits__text">
                  {textItem}
                </p>
              ),
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
