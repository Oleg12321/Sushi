import { useState, useMemo } from "react";
import type { Street } from "~/components/DeliveryAndPayment";

export function useDelivery(initial: Street[]) {
  const [streets] = useState<Street[]>(initial);
  const [query, setQuery] = useState("");
  const [selectedStreet, setSelectedStreet] = useState<Street | null>(null);

  const filtered = useMemo(() => {
    if (!query) return streets;

    const normalize = (s: string) =>
      s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");

    const normQuery = normalize(query);
    return streets.filter((s) => normalize(s.name).includes(normQuery));
  }, [streets, query]);

  const selectStreet = (street: Street) => setSelectedStreet(street);
  return {
    streets: filtered,
    selectedStreet,
    setSelectedStreet,
    query,
    setQuery,
    selectStreet,
  };
}
