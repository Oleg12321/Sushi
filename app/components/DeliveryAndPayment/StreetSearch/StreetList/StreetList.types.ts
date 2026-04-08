import type { Street } from "../../DeliveryAndPayment.types";

export interface StreetListProps {
  streets: Street[];
  selectedStreet: Street | null;
  onSelectStreet: (street: Street) => void;
  setShowList: React.Dispatch<React.SetStateAction<boolean>>;
}
