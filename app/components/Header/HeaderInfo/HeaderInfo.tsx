import React from "react";
import type { HeaderInfoProps } from "../HeaderInfo.types";

export default function HeaderInfo({ headerInfoData }: HeaderInfoProps) {
  return (
    <div className="header__info">
      {headerInfoData.map(({ infoItem, cityAndHours }) => (
        <span key={infoItem} className="header__info-item">
          {infoItem} <span className="header__city">{cityAndHours}</span>
        </span>
      ))}
    </div>
  );
}
