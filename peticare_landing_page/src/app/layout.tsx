import type { Metadata, Viewport } from "next";
import { Gabarito, Hanken_Grotesk } from "next/font/google";
import "./globals.css";

const display = Gabarito({
  variable: "--font-display",
  subsets: ["latin"],
});

const body = Hanken_Grotesk({
  variable: "--font-body",
  subsets: ["latin"],
});

const title = "Peticare: back-office automation for vet clinics";
const description =
  "Peticare takes reminders, refill requests, insurance claims and records chasing off your clinic’s desk, so your team can be with the animals.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", siteName: "Peticare" },
};

export const viewport: Viewport = {
  themeColor: "#bfddf2",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
