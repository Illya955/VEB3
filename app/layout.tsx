// Воробей Ілля, група IT-31
import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Онлайн-курси | Воробей Ілля, IT-31",
  description: "Підсумкова практична робота з Next.js",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk">
      <body>
        <header>
          <nav>
            <Link href="/">Головна</Link>
            <Link href="/catalog">Каталог курсів</Link>
            <Link href="/form">Реєстрація</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer>Виконав: Воробей Ілля, група IT-31</footer>
      </body>
    </html>
  );
}
