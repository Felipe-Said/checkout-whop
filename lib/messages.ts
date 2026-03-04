import enUS from "@/messages/en-US.json";
import ptBR from "@/messages/pt-BR.json";
import esES from "@/messages/es-ES.json";
import frFR from "@/messages/fr-FR.json";
import { SupportedLocale } from "@/lib/i18n";

const dictionary = { "en-US": enUS, "pt-BR": ptBR, "es-ES": esES, "fr-FR": frFR };

export function getMessages(locale: SupportedLocale) {
  return dictionary[locale];
}
