import { createContext, useContext } from "react";
import { dictionaries, type Dictionary, type Language } from "./i18n";

export const I18nContext = createContext<{ t: Dictionary; language: Language }>({ t: dictionaries.pt, language: "pt" });

export function useI18n() {
  return useContext(I18nContext);
}
