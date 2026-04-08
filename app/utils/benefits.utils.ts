import type { BenefitsList } from "~/components/Benefits/Benefits.types";

export function isList(item: unknown): item is BenefitsList {
  return typeof item === "object" && item !== null && "item" in item;
}
