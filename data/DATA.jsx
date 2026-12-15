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
import { GrLanguage } from "react-icons/gr";
import { FaRegBell } from "react-icons/fa";
import { IoColorPaletteOutline } from "react-icons/io5";
import { LuShieldCheck } from "react-icons/lu";
import { IoInformationCircleOutline } from "react-icons/io5";

export const menuItems = [
  {
    id: 1,
    href: "/",
    label: "hause",
    FA: "خانه",
    icon: RiHome8Line,
  },
  { id: 2, href: "/preis", label: "preis", icon: IoPricetagsOutline },
  {
    id: 3,
    href: "/rechnungen",
    label: "rechnungen",
    FA: "صورت‌حساب‌ها",
    icon: LiaFileInvoiceSolid,
  },
  { id: 4, href: "/aufgaben", label: "aufgaben", icon: BiTask },
  {
    id: 5,
    href: "/buchhaltung",
    label: "buchhaltung",
    FA: "حسابداری",
    icon: MdOutlineAccountBalance,
  },
  {
    id: 6,
    href: "/einstellungen",
    label: "einstellungen",
    FA: "تنظیمات",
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
export const records = [
  {
    id: 1,
    service: "Erstellung eines Benutzerkontos",
    type: "Online-Dienstleistung",
    price: "450.000",
    description: "Erstellung und Aktivierung eines neuen Benutzerkontos.",
    status: "Aktiv",
  },
  {
    id: 2,
    service: "Druck und Kopie",
    type: "Druckservice",
    price: "15.000",
    description: "Drucken von Dokumenten in Farbe oder Schwarz-Weiß.",
    status: "Aktiv",
  },
  {
    id: 3,
    service: "Terminvereinbarung",
    type: "Online-Dienstleistung",
    price: "59.000",
    description:
      "Online-Terminvereinbarung inklusive Prüfung der Kundendaten und Ausdruck der Bestätigung.",
    status: "Aktiv",
  },
  {
    id: 4,
    service: "Dokumentenbearbeitung",
    type: "Büroservice",
    price: "120.000",
    description:
      "Bearbeitung, Formatierung und Vorbereitung verschiedener Dokumente.",
    status: "Inaktiv",
  },
  {
    id: 5,
    service: "Dateikonvertierung",
    type: "Computer-Service",
    price: "35.000",
    description:
      "Konvertierung verschiedener Dateiformate. Bei Bedarf werden die Dateien zusätzlich geprüft, optimiert und für den Druck vorbereitet.",
    status: "Aktiv",
  },
  {
    id: 6,
    service: "Antragsbearbeitung",
    type: "Büroservice",
    price: "200.000",
    description: "Ausfüllen und Überprüfung von Verwaltungsformularen.",
    status: "Aktiv",
  },
];
export const ServicesSort = [
  { id: "1", title: "Nach Name" },
  { id: "2", title: "Nach Datum" },
];
export const Setting = [
  {
    id: 1,
    icon: GrLanguage,
    title: "Sprache ändern",
    description: "Wählen Sie Ihre gewünschte Sprache aus.",
  },
  {
    id: 2,
    icon: FaRegBell,
    title: "Benachrichtigungen",
    description: "Verwalten Sie Ihre Benachrichtigungseinstellungen.",
  },
  {
    id: 3,
    icon: IoColorPaletteOutline,
    title: "Darstellung",
    description: "Passen Sie das Erscheinungsbild an.",
  },
  {
    id: 4,
    icon: LuShieldCheck,
    title: "Datenschutz",
    description: "Ihre Daten und Privatsphäre.",
  },
  {
    id: 5,
    icon: IoInformationCircleOutline,
    title: "Über die Anwendung",
    description: "Version, Informationen und mehr.",
  },
];
