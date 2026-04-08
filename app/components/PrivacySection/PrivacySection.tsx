import React from "react";
import PrivacyBlock from "./PrivacyBlock/PrivacyBlock";
import { privacyPolicyContent } from "./PrivacySection.content";
import "./PrivacySection.css";
export default function PrivacySection() {
  return (
    <section className="privacy">
      <div className="privacy__container container">
        <h1 className="privacy__title">Політика конфіденційності</h1>

        <div className="privacy__content">
          {privacyPolicyContent.map((block, idx) => (
            <PrivacyBlock key={`${block.title}-${idx}`} {...block} />
          ))}
        </div>
      </div>
    </section>
  );
}
