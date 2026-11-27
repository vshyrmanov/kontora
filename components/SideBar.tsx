"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useI18n, type TKey } from "@/lib/i18n";
import { CalendarIcon } from "@/components/Icons";

type NavItem = {
  href: string;
  labelKey: TKey;
  Icon: typeof CalendarIcon;
};

/* Пока один пункт. Добавление следующего — одна строка здесь. */
const ITEMS: NavItem[] = [{ href: "/visits", labelKey: "nav.visits", Icon: CalendarIcon }];

type Props = {
  open: boolean;
  onNavigate: () => void;
};

export function SideBar({ open, onNavigate }: Props) {
  const pathname = usePathname();
  const { t } = useI18n();

  return (
    <aside className="sidebar" data-open={open}>
      <nav className="nav">
        {ITEMS.map(({ href, labelKey, Icon }) => {
          const active = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <Link
              key={href}
              href={href}
              className="nav-link"
              aria-current={active ? "page" : undefined}
              onClick={onNavigate}
            >
              <Icon size={17} />
              {t(labelKey)}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
