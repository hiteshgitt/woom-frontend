import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Jost,
  Space_Grotesk,
  JetBrains_Mono,
} from "next/font/google";
import { LangProvider } from "@/lib/i18n";
import "./globals.css";

// Wooom base fonts
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500"],
  display: "swap",
});

// Claude Design editorial fonts
const spaceGrotesk = Space_Grotesk({
  variable: "--font-cd-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-cd-mono",
  subsets: ["latin"],
  weight: ["300", "400"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "wooom — sandbox",
  description: "Isolated prototyping sandbox for wooom.",
};

const fontVars = [
  cormorant.variable,
  jost.variable,
  spaceGrotesk.variable,
  jetbrainsMono.variable,
].join(" ");

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${fontVars} antialiased`}>
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
