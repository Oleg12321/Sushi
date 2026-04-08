import React, { useEffect, useState } from "react";
import type { StreetSearchProps } from "./StreetSearch.types";
import "./StreetSearch.css";
import StreetList from "./StreetList/StreetList";

export default function StreetSearch({
  streets,
  query,
  onQueryChange,
  onSelectStreet,
  selectedStreet,
}: StreetSearchProps) {
  const [showList, setShowList] = useState(false);
  useEffect(() => {
    if (selectedStreet) {
      onQueryChange(selectedStreet.name);
    }
  }, [selectedStreet, onQueryChange]);
  const handleFocus = () => {
    setShowList(true);
    if (selectedStreet && query === selectedStreet.name) {
      onQueryChange("");
    }
  };
  const handleBlur = () => {
    setTimeout(() => setShowList(false), 200);
  };
  return (
    <div className="street-search">
      <input
        id="street-search"
        type="text"
        value={query}
        placeholder="Введіть адресу..."
        onChange={(e) => onQueryChange(e.target.value)}
        onFocus={handleFocus}
        onBlur={handleBlur}
      />
      <label htmlFor="street-search" className="control-label__title">
        Адреса доставки
      </label>
      <div className="street-search__list-place">
        {showList && streets.length > 0 && (
          <StreetList
            streets={streets}
            setShowList={setShowList}
            selectedStreet={selectedStreet}
            onSelectStreet={onSelectStreet}
          />
        )}
      </div>
    </div>
  );
}
