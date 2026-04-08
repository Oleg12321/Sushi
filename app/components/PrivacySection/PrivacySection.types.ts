export interface PrivacyBlock {
  title: string;
  items: PrivacyListItem[];
  isFirst?: boolean;
}
export type PrivacyListItem = {
  subtitle?: string;
  paragraphs: string[] | string;
};
