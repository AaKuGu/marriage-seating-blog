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
    "Thoughtful guides and a free template for planning your wedding seating chart.",
  verification: {
    google: "8NTY0fzCMEUN75ofl9UNeSIxNubSaTS-pczpz4zgjyA",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "SeatingChart",
    title: "SeatingChart | Wedding Seating Guides",
    description:
      "Thoughtful guides and a free template for planning your wedding seating chart.",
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
