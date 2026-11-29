import type { Locale } from "../../routing/routes";

export function formatWholeNumber(value: number, locale: Locale): string {
  return new Intl.NumberFormat(locale).format(value);
}
