import type { Street } from "../DeliveryAndPayment.types";

export interface StreetSearchProps {
  streets: Street[];
  query: string;
  onQueryChange: (q: string) => void;
  onSelectStreet: (street: Street) => void;
  selectedStreet: Street | null;
}
