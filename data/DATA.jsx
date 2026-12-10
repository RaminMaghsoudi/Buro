import { RiHome8Line } from "react-icons/ri";
import { IoPricetagsOutline } from "react-icons/io5";
import { LiaFileInvoiceSolid } from "react-icons/lia";
import { BiTask } from "react-icons/bi";
import { MdOutlineAccountBalance } from "react-icons/md";
import { IoSettingsOutline } from "react-icons/io5";
import { LiaEuroSignSolid } from "react-icons/lia";
import { GoChecklist } from "react-icons/go";
import { TfiTimer } from "react-icons/tfi";
import { CgMenuGridO } from "react-icons/cg";
import { FaChevronRight } from "react-icons/fa6";

export const menuItems = [
  {
    id: 1,
    href: "/",
    label: "hause",
    icon: RiHome8Line,
  },
  { id: 2, href: "/preis", label: "preis", icon: IoPricetagsOutline },
  {
    id: 3,
    href: "/rechnungen",
    label: "rechnungen",
    icon: LiaFileInvoiceSolid,
  },
  { id: 4, href: "/aufgaben", label: "aufgaben", icon: BiTask },
  {
    id: 5,
    href: "/buchhaltung",
    label: "buchhaltung",
    icon: MdOutlineAccountBalance,
  },
  {
    id: 6,
    href: "/einstellungen",
    label: "einstellungen",
    icon: IoSettingsOutline,
  },
];
export const Features_Price = [
  {
    id: 1,
    icon: LiaEuroSignSolid,
    title: "Neuen Preis hinzufügen",
    description:
      "Erstellen Sie neue Preise und fügen Sie alle wichtigen Informationen hinzu. Verwalten Sie Ihre Preise einfach und übersichtlich.",
    href: "/preis",
    baceicon: FaChevronRight,
  },
  {
    id: 2,
    icon: GoChecklist,
    title: "Preis Liste",
    description:
      "Hier finden Sie alle gespeicherten Preise auf einen Blick. Bearbeiten, ergänzen und verwalten Sie Ihre Preise ganz einfach.",
    href: "/preis",
    baceicon: FaChevronRight,
  },
  {
    id: 3,
    icon: CgMenuGridO,
    title: "Vorhandene Rechnungen",
    description:
      "Greifen Sie auf bereits erstellte Rechnungen zu. Sehen Sie Rechnungsdetails ein und verwalten Sie Ihre bisherigen Abrechnungen.",
    href: "/preis",
    baceicon: FaChevronRight,
  },
  {
    id: 4,
    icon: TfiTimer,
    title: "Preis Liste der Innung",
    description:
      "Hier finden Sie die offiziellen Preislisten Ihrer Innung. Nutzen Sie die hinterlegten Preise als Grundlage für Ihre Kalkulationen.",
    href: "/preis",
    baceicon: FaChevronRight,
  },
];
export const Constant = [
  { id: 1, GR: "Kategorien für Dienstleistungen und Preise" },
];
export const ServicesPrice = [
  { id: "all", title: "Alle Dienstleistungen" },
  { id: "office", title: "Büroservice" },
  { id: "print", title: "Druckservice" },
  { id: "scan", title: "Scan & Archivierung" },
];
