"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export const LANGS = ["uk", "en"] as const;
export type Lang = (typeof LANGS)[number];

export const LANG_KEY = "kontora.lang";
export const DEFAULT_LANG: Lang = "uk";

/* Украинский словарь — источник истины для набора ключей. */
const uk = {
  "app.name": "Контора",
  "app.mark": "К",

  "login.title": "Вхід до системи",
  "login.sub": "Введіть дані облікового запису",
  "login.login": "Логін",
  "login.loginPlaceholder": "Ваш логін",
  "login.password": "Пароль",
  "login.passwordPlaceholder": "Ваш пароль",
  "login.submit": "Увійти",
  "login.error": "Невірний логін або пароль",
  "login.hint": "Тестовий доступ:",

  "nav.visits": "Візити",
  "nav.open": "Відкрити меню",
  "nav.close": "Закрити меню",

  "user.menu": "Меню користувача",
  "user.role": "Суперадміністратор",
  "user.signOut": "Вийти",

  "theme.toLight": "Увімкнути світлу тему",
  "theme.toDark": "Увімкнути темну тему",

  "lang.label": "Мова інтерфейсу",

  "visits.title": "Візити",
  "visits.sub": "Записи клієнтів та графік видачі документів",
  "visits.empty.title": "Записів ще немає",
  "visits.empty.text":
    "Сторінка працює, але дані поки що не підключені. Список візитів з'явиться після того, як зробимо наступну фічу.",
} as const;

export type TKey = keyof typeof uk;

/* Record<TKey, string> заставит компилятор ругаться, если в английском
   словаре забыт любой ключ или добавлен лишний. */
const en: Record<TKey, string> = {
  "app.name": "Kontora",
  "app.mark": "K",

  "login.title": "Sign in",
  "login.sub": "Enter your account details",
  "login.login": "Login",
  "login.loginPlaceholder": "Your login",
  "login.password": "Password",
  "login.passwordPlaceholder": "Your password",
  "login.submit": "Sign in",
  "login.error": "Wrong login or password",
  "login.hint": "Test access:",

  "nav.visits": "Visits",
  "nav.open": "Open menu",
  "nav.close": "Close menu",

  "user.menu": "User menu",
  "user.role": "Superadmin",
  "user.signOut": "Sign out",

  "theme.toLight": "Switch to light theme",
  "theme.toDark": "Switch to dark theme",

  "lang.label": "Interface language",

  "visits.title": "Visits",
  "visits.sub": "Client appointments and document pickup schedule",
  "visits.empty.title": "No records yet",
  "visits.empty.text":
    "The page works, but no data is wired up yet. The visit list will appear once we build the next feature.",
};

const DICTS: Record<Lang, Record<TKey, string>> = { uk, en };

function isLang(value: unknown): value is Lang {
  return typeof value === "string" && (LANGS as readonly string[]).includes(value);
}

type I18nValue = {
  lang: Lang;
  setLang: (next: Lang) => void;
  t: (key: TKey) => string;
};

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  /* Первый рендер должен совпасть с серверным, поэтому стартуем с дефолта,
     а реальное значение из localStorage подхватываем после монтирования. */
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(LANG_KEY);
      if (isLang(stored) && stored !== DEFAULT_LANG) setLangState(stored);
    } catch {
      /* приватный режим браузера — молча остаёмся на дефолте */
    }
  }, []);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem(LANG_KEY, next);
    } catch {
      /* не критично */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo<I18nValue>(
    () => ({
      lang,
      setLang,
      t: (key: TKey) => DICTS[lang][key],
    }),
    [lang, setLang],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n используется вне I18nProvider");
  return ctx;
}
