"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";
import { useI18n } from "@/lib/i18n";
import { LangSwitch } from "@/components/LangSwitch";
import { ThemeSwitch } from "@/components/ThemeSwitch";

export default function LoginPage() {
  const { user, ready, signIn } = useAuth();
  const { t } = useI18n();
  const router = useRouter();

  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [failed, setFailed] = useState(false);

  /* Уже авторизован — на странице логина ему делать нечего. */
  useEffect(() => {
    if (ready && user) router.replace("/visits");
  }, [ready, user, router]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (signIn(login.trim(), password)) {
      router.replace("/visits");
    } else {
      setFailed(true);
    }
  }

  if (!ready || user) {
    return (
      <div className="boot">
        <div className="boot-dot" />
      </div>
    );
  }

  return (
    <div className="login-screen">
      <div className="login-bar">
        <LangSwitch />
        <ThemeSwitch />
      </div>

      <div className="login-body">
        <div className="login-card">
          <div className="login-mark" aria-hidden="true">
            {t("app.mark")}
          </div>
          <h1 className="login-title">{t("login.title")}</h1>
          <p className="login-sub">{t("login.sub")}</p>

          <form className="login-form" onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label className="field-label" htmlFor="login">
                {t("login.login")}
              </label>
              <input
                id="login"
                className="input"
                type="text"
                value={login}
                autoComplete="username"
                autoCapitalize="off"
                spellCheck={false}
                placeholder={t("login.loginPlaceholder")}
                aria-invalid={failed}
                onChange={(event) => {
                  setLogin(event.target.value);
                  setFailed(false);
                }}
              />
            </div>

            <div className="field">
              <label className="field-label" htmlFor="password">
                {t("login.password")}
              </label>
              <input
                id="password"
                className="input"
                type="password"
                value={password}
                autoComplete="current-password"
                placeholder={t("login.passwordPlaceholder")}
                aria-invalid={failed}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setFailed(false);
                }}
              />
            </div>

            <p className="login-error" role="alert">
              {failed ? t("login.error") : ""}
            </p>

            <button
              type="submit"
              className="btn btn-block"
              disabled={login.trim() === "" || password === ""}
            >
              {t("login.submit")}
            </button>
          </form>

          <p className="login-hint">
            {t("login.hint")} <code>superadmin / superadmin</code>
          </p>
        </div>
      </div>
    </div>
  );
}
