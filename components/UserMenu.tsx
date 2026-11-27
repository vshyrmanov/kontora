"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";
import { useI18n } from "@/lib/i18n";
import { SignOutIcon, UserIcon } from "@/components/Icons";

export function UserMenu() {
  const { user, signOut } = useAuth();
  const { t } = useI18n();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  /* Закрытие по клику вне меню и по Escape. */
  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: MouseEvent) {
      if (!boxRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function handleSignOut() {
    setOpen(false);
    signOut();
    router.replace("/login");
  }

  return (
    <div className="usermenu" ref={boxRef}>
      <button
        type="button"
        className="avatar"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={t("user.menu")}
      >
        <UserIcon size={17} />
      </button>

      {open && (
        <div className="menu" role="menu">
          <div className="menu-head">
            <div className="menu-name">{user?.login ?? "—"}</div>
            <div className="menu-role">{t("user.role")}</div>
          </div>
          <button
            type="button"
            className="menu-item menu-item-danger"
            role="menuitem"
            onClick={handleSignOut}
          >
            <SignOutIcon size={17} />
            {t("user.signOut")}
          </button>
        </div>
      )}
    </div>
  );
}
