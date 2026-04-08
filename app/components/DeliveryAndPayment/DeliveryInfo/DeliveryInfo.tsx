import React from "react";
import "./DeliveryInfo.css";
import type { DeliveryInfoProps } from "./DeliveryInfo.types";

export default function DeliveryInfo({ rulesDelivery }: DeliveryInfoProps) {
  return (
    <div className="delivery-info">
      {rulesDelivery.map(({ title, items }) => (
        <div key={title} className="delivery-info__section">
          {title && <h5 className="delivery-info__title">{title}</h5>}
          {items.map((item, idx) =>
            Array.isArray(item) ? (
              <div key={idx} className="delivery-info__group">
                {item.map((text, textIdx) => (
                  <p key={`${idx}-${textIdx}`} className="delivery-info__text">
                    {text}
                  </p>
                ))}
              </div>
            ) : (
              <p key={idx} className="delivery-info__text">
                {item}
              </p>
            ),
          )}
        </div>
      ))}
    </div>
  );
}
