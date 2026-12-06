import "./page.module.css";
import { Box } from "@mui/material";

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

export default function PriceLayout({ children }) {
  return <div>645{children}</div>;
}
