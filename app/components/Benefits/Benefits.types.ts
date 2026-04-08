export interface BenefitsTypes {
  title: string;
  text?: (string | BenefitsList)[];
  classTitle: string;
}
export interface BenefitsList {
  listTitle?: string;
  item: string[];
}
