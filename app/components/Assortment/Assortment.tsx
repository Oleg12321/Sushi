import type { AssortmentDataProps } from "./Assortment.types";
import AssortmentList from "./AssortmentList/AssortmentList";

export default function Assortment({ data }: AssortmentDataProps) {
  return (
    <div>
      <ul>
        {data.map((item, idx) => (
          <AssortmentList key={`${item.title ?? idx}`} {...item} />
        ))}
      </ul>
    </div>
  );
}
