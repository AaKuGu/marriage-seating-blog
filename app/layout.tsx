import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { siteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "SeatingChart | Wedding Seating Guides",
    template: "%s | SeatingChart",
  },
  description:
    "Free, step-by-step guides to help you plan and organize your wedding seating chart without the stress.",
  verification: {
    google: "8NTY0fzCMEUN75ofl9UNeSIxNubSaTS-pczpz4zgjyA",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "SeatingChart",
    title: "SeatingChart | Wedding Seating Guides",
    description:
      "Free, step-by-step guides to help you plan and organize your wedding seating chart without the stress.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
