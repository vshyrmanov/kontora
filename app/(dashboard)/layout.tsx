"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";
import { TopBar } from "@/components/TopBar";
import { SideBar } from "@/components/SideBar";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const { user, ready } = useAuth();
  const router = useRouter();
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => {
    if (ready && !user) router.replace("/login");
  }, [ready, user, router]);

  /* Пока не прочитали localStorage, решение принимать рано: показываем
     нейтральный экран. Иначе был бы прыжок с дашборда на логин. */
  if (!ready || !user) {
    return (
      <div className="boot">
        <div className="boot-dot" />
      </div>
    );
  }

  return (
    <div className="shell">
      <TopBar navOpen={navOpen} onToggleNav={() => setNavOpen((value) => !value)} />

      <div className="body-row">
        <SideBar open={navOpen} onNavigate={() => setNavOpen(false)} />
        {navOpen && (
          <div className="scrim" onClick={() => setNavOpen(false)} aria-hidden="true" />
        )}
        <main className="content">{children}</main>
      </div>
    </div>
  );
}
