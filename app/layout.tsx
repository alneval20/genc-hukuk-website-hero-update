import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { FixedContact } from "@/components/fixed-contact";

export const metadata: Metadata = {
  metadataBase: new URL("https://genc-hukuk.example"),
  title: {
    default: "Genç Hukuk | Danışmanlık & Arabuluculuk",
    template: "%s | Genç Hukuk"
  },
  description:
    "İstanbul merkezli Genç Hukuk, danışmanlık, arabuluculuk, dava takibi ve tazminat süreçlerinde profesyonel hukuki destek sunar.",
  keywords: [
    "Genç Hukuk",
    "avukat",
    "İstanbul avukat",
    "sigorta hukuku",
    "icra hukuku",
    "bedeni hasar tazminatı",
    "araç değer kaybı"
  ],
  openGraph: {
    title: "Genç Hukuk | Danışmanlık & Arabuluculuk",
    description:
      "Bireysel ve kurumsal müvekkiller için profesyonel hukuki danışmanlık, dava takibi ve arabuluculuk desteği.",
    type: "website",
    locale: "tr_TR"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Header />
        <main>{children}</main>
        <Footer />
        <FixedContact />
      </body>
    </html>
  );
}
