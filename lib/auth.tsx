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

/* ВРЕМЕННОЕ РЕШЕНИЕ, пока нет бэкенда.
   Пароль лежит в localStorage в открытом виде и проверяется на клиенте —
   в продакшене так нельзя. Когда подключим Express, здесь останется только
   хранение токена, а проверка уйдёт на сервер. */

const AUTH_KEY = "kontora.auth";

const CREDENTIALS = {
  login: "superadmin",
  password: "superadmin",
} as const;

export type User = {
  login: string;
  role: "superadmin";
};

type StoredAuth = {
  login: string;
  password: string;
};

function readStored(): StoredAuth | null {
  try {
    const raw = localStorage.getItem(AUTH_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (
      typeof parsed === "object" &&
      parsed !== null &&
      "login" in parsed &&
      "password" in parsed &&
      typeof (parsed as StoredAuth).login === "string" &&
      typeof (parsed as StoredAuth).password === "string"
    ) {
      return parsed as StoredAuth;
    }
    return null;
  } catch {
    return null;
  }
}

function matches(login: string, password: string): boolean {
  return login === CREDENTIALS.login && password === CREDENTIALS.password;
}

type AuthValue = {
  /** null — не авторизован. */
  user: User | null;
  /** false — ещё не прочитали localStorage, решение принимать рано. */
  ready: boolean;
  signIn: (login: string, password: string) => boolean;
  signOut: () => void;
};

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = readStored();
    if (stored && matches(stored.login, stored.password)) {
      setUser({ login: stored.login, role: "superadmin" });
    }
    setReady(true);
  }, []);

  const signIn = useCallback((login: string, password: string) => {
    if (!matches(login, password)) return false;
    try {
      localStorage.setItem(AUTH_KEY, JSON.stringify({ login, password }));
    } catch {
      /* сессия проживёт до перезагрузки страницы */
    }
    setUser({ login, role: "superadmin" });
    return true;
  }, []);

  const signOut = useCallback(() => {
    try {
      localStorage.removeItem(AUTH_KEY);
    } catch {
      /* не критично */
    }
    setUser(null);
  }, []);

  const value = useMemo<AuthValue>(
    () => ({ user, ready, signIn, signOut }),
    [user, ready, signIn, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth используется вне AuthProvider");
  return ctx;
}
