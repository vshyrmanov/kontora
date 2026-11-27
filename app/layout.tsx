import type { Metadata, Viewport } from "next";
import { Providers } from "@/lib/providers";
import { DEFAULT_LANG, LANG_KEY } from "@/lib/i18n";
import { THEME_KEY } from "@/lib/theme";
import "./globals.css";

export const metadata: Metadata = {
  title: "Контора",
  description: "Облік візитів клієнтів та графік видачі документів",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

/* Синхронный скрипт: выполняется до первой отрисовки и ставит тему и язык
   на <html>. Без него при тёмной теме страница на миг мигнёт светлой,
   потому что React успевает отрендерить до чтения localStorage. */
const BOOT_SCRIPT = `
(function () {
  try {
    var t = localStorage.getItem('${THEME_KEY}');
    if (t !== 'light' && t !== 'dark') {
      t = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    document.documentElement.dataset.theme = t;

    var l = localStorage.getItem('${LANG_KEY}');
    document.documentElement.lang = (l === 'uk' || l === 'en') ? l : '${DEFAULT_LANG}';
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={DEFAULT_LANG} data-theme="light" suppressHydrationWarning>
      <body>
        {/* Должен стоять первым: выполняется до парсинга остального body. */}
        <script dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
