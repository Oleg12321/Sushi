import { linkify } from "../helpers/linkify";
import type { OfferListProps } from "../PublicOffer.types";

export default function OfferList({ ordered, items }: OfferListProps) {
  const ListTag = ordered ? "ol" : "ul";

  return (
    <ListTag className="offer__list">
      {items.map((item, index) => {
        if (typeof item === "string") {
          return <li key={index}>{linkify(item)}</li>;
        }

        return (
          <li key={index}>
            {linkify(item.text)}

            {item.sublist && (
              <OfferList
                ordered={item.sublist.ordered}
                items={item.sublist.items}
              />
            )}
          </li>
        );
      })}
    </ListTag>
  );
}
