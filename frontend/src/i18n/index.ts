import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./en.json";
import hi from "./hi.json";
import kn from "./kn.json";

const saved =
  typeof localStorage !== "undefined"
    ? localStorage.getItem("sv-lang") || "en"
    : "en";

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    hi: { translation: hi },
    kn: { translation: kn },
  },
  lng: saved,
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

export function setLanguage(lng: "en" | "hi" | "kn") {
  i18n.changeLanguage(lng);
  localStorage.setItem("sv-lang", lng);
  document.documentElement.lang = lng;
}

document.documentElement.lang = saved;

export default i18n;
