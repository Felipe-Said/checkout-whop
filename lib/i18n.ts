export const SUPPORTED_LOCALES = ["en-US", "pt-BR", "es-ES", "fr-FR"] as const;
export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

export function normalizeLocale(input?: string | null): SupportedLocale {
  if (!input) return "en-US";
  const lower = input.toLowerCase();
  const direct = SUPPORTED_LOCALES.find((l) => l.toLowerCase() === lower);
  if (direct) return direct;
  if (lower.startsWith("pt")) return "pt-BR";
  if (lower.startsWith("es")) return "es-ES";
  if (lower.startsWith("fr")) return "fr-FR";
  return "en-US";
}

export function detectLocale(acceptLanguage?: string | null, geoCountry?: string | null): SupportedLocale {
  const preferred = acceptLanguage?.split(",")[0]?.trim();
  const fromHeader = normalizeLocale(preferred);
  if (fromHeader !== "en-US" || preferred?.toLowerCase().startsWith("en")) return fromHeader;

  const country = (geoCountry || "").toUpperCase();
  if (country === "BR") return "pt-BR";
  if (["ES", "MX", "AR", "CO", "CL", "PE"].includes(country)) return "es-ES";
  if (["FR", "BE", "CA"].includes(country)) return "fr-FR";
  return "en-US";
}
