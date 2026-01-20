import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import Backend from "i18next-http-backend";

const supportedLanguages = new Set(["en", "ja", "ko", "zh-cn", "zh-tw"]);

const normalizeLanguage = (lang: string) => {
  const lower = lang.toLowerCase();
  if (lower.startsWith("zh")) {
    if (lower.includes("tw") || lower.includes("hant") || lower.includes("hk") || lower.includes("mo")) {
      return "zh-tw";
    }
    return "zh-cn";
  }
  if (lower.startsWith("en")) {
    return "en";
  }
  if (lower.startsWith("ja")) {
    return "ja";
  }
  if (lower.startsWith("ko")) {
    return "ko";
  }
  return null;
};

const getBrowserLanguage = () => {
  if (typeof navigator === "undefined") {
    return null;
  }
  const candidates = [...(navigator.languages || []), navigator.language].filter(Boolean);

  return candidates.map(normalizeLanguage).find(lang => lang && supportedLanguages.has(lang)) ?? null;
};

export const getInitialLanguage = () => {
  const stored = localStorage.getItem("lang");
  if (stored) {
    return stored;
  }
  const initial = getBrowserLanguage() || "zh-cn";
  localStorage.setItem("lang", initial);
  return initial;
};

i18n
  .use(Backend)
  .use(initReactI18next)
  .init({
    lng: getInitialLanguage(),
    fallbackLng: "en",
    interpolation: {
      escapeValue: false,
    },
    returnEmptyString: false,
  });

export default i18n;
