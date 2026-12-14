import classess from "./page.module.css";
import PriceSidebar from "@/components/sidebar/price-sidebar";

export const metadata = {
  title: "Price List | Büro Automation",
  description:
    "Verwalten und Anzeigen von Dienstleistungspreislisten in der Büroautomation.",
  applicationName: "Büro",
  generator: "Next.js",
  referrer: "origin-when-cross-origin",
  keywords: [
    "Büroautomation",
    "Preisliste",
    "Dienstleistungspreise",
    "Büroverwaltung",
    "DSC",
  ],
  authors: [{ name: "TESSA", url: "https://Tessa24.com" }],
  creator: "Ramin Maghsoudi",
  publisher: "DSC",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export default async function PriceLayout({ children }) {
  return (
    <main className={classess.PricePage}>
      <PriceSidebar />
      {children}
    </main>
  );
}
