import type { Metadata } from "next";
import Image from "next/image";
import { Bebas_Neue, JetBrains_Mono } from "next/font/google";
import { Header } from "@/components/Header";
import { RankMapsLink } from "@/components/RankMapsLink";
import ytIcon from "./photos/YTIcon.png";
import czIcon from "./photos/CZIcon.png";
import "./globals.css";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: {
    default: "Home",
    template: "%s | COD Zombies EE Guides & Tutorials",
  },
  description:
    "Tutorials and guides for all Call of Duty Zombies Easter eggs. Browse by game and map: main quests and side Easter eggs.",
  icons: {
    icon: czIcon.src,
    shortcut: czIcon.src,
    apple: czIcon.src,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bebas.variable} ${jetbrains.variable}`}>
      <head>
        <link
          href="https://fonts.cdnfonts.com/css/deutsch-gotisch-heavy"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen font-body">
        <div className="grit-overlay fixed inset-0 z-0" aria-hidden />
        <Header />
        <main className="relative z-10 mx-auto max-w-6xl px-4 py-8">
          {children}
        </main>
        <footer className="relative z-10 border-t border-zombie-border bg-zombie-panel/50 py-6 text-sm text-zombie-mute">
          <div className="relative">
            <a
              href="https://www.youtube.com/@kn1ght443"
              target="_blank"
              rel="noreferrer"
              aria-label="KN1GHT443 YouTube channel"
            >
              <Image
                src={ytIcon}
                alt="YouTube"
                className="absolute left-4 top-1/2 h-8 w-14 -translate-y-1/2 object-contain"
              />
            </a>
            <span className="pointer-events-none absolute bottom-2 right-4 text-xs text-zombie-mute/80">
              Made by TakeNotes Inc.
            </span>
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 text-left sm:flex-row sm:items-center sm:justify-between">
              <span>
                Call of Duty Zombies Easter Eggs — guides & tutorials. Not affiliated
                with Activision.
              </span>
              <RankMapsLink />
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
