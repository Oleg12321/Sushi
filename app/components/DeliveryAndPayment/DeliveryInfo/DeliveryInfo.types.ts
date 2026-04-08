export interface DeliveryInfoTypes {
  title: string;
  items: string[] | DeliveryItem;
}
export type DeliveryItem = string[][];

export interface DeliveryInfoProps {
  rulesDelivery: DeliveryInfoTypes[];
}
