import { RiHome8Line } from "react-icons/ri";
import { IoPricetagsOutline } from "react-icons/io5";
import { LiaFileInvoiceSolid } from "react-icons/lia";
import { BiTask } from "react-icons/bi";
import { MdOutlineAccountBalance } from "react-icons/md";
import { IoSettingsOutline } from "react-icons/io5";
import { GrLanguage } from "react-icons/gr";
import { FaRegBell } from "react-icons/fa";
import { IoColorPaletteOutline } from "react-icons/io5";
import { LuShieldCheck } from "react-icons/lu";
import { IoInformationCircleOutline } from "react-icons/io5";
import { LiaEuroSignSolid } from "react-icons/lia";
import { GoChecklist } from "react-icons/go";
import { TfiTimer } from "react-icons/tfi";
import { CgMenuGridO } from "react-icons/cg";

export const main_header = [
  {
    id: 0,
    href: "/",
    label: "hause",
    FA: "خانه",
    icon: RiHome8Line,
  },
  {
    id: 1,
    href: "/preis",
    label: "preis",
    FA: "قیمت",
    icon: IoPricetagsOutline,
  },
  {
    id: 2,
    href: "/rechnungen",
    label: "rechnungen",
    FA: "صورت‌حساب‌ها",
    icon: LiaFileInvoiceSolid,
  },
  { id: 3, href: "/aufgaben", label: "aufgaben", FA: "وظایف", icon: BiTask },
  {
    id: 4,
    href: "/buchhaltung",
    label: "buchhaltung",
    FA: "حسابداری",
    icon: MdOutlineAccountBalance,
  },
  {
    id: 5,
    href: "/einstellungen",
    label: "einstellungen",
    FA: "تنظیمات",
    icon: IoSettingsOutline,
  },
];
export const main_context = [
  {
    id: 1,
    GR: "scan",
    FA: "QR-Code",
  },
  {
    id: 2,
    GR: "Kreativität",
    FA: "خلاقیت",
  },
  {
    id: 3,
    GR: "Innovation",
    FA: "نوآوری",
  },
  {
    id: 4,
    GR: "Teamarbeit",
    FA: "کار تیمی",
  },
  {
    id: 5,
    GR: "Um weiter in Kontakt zu bleiben oder das Gespräch fortzuführen, nutzen Sie bitte die verfügbaren Kontaktkanäle.",
    FA: "برای ارتباط بیشتر با من و پیگیری ، لطفا با من در راه های ارتباطی ، تماس بگیرید",
  },
  {
    id: 6,
    GR: "Benutzerprofilbild",
    FA: "تصویر پروفایل کاربر",
  },
];
export const Setting = [
  {
    id: 0,
    icon: GrLanguage,
    GR: "Sprache ändern",
    DS_GR: "Wählen Sie Ihre gewünschte Sprache aus.",
    FA: "تغییر زبان",
    DS_FA: "زبان مورد نظر خود را انتخاب کنید.",
  },
  {
    id: 1,
    icon: FaRegBell,
    GR: "Benachrichtigungen",
    DS_GR: "Verwalten Sie Ihre Benachrichtigungseinstellungen.",
    FA: "اعلان‌ها",
    DS_FA: "تنظیمات اعلان‌های خود را مدیریت کنید.",
  },
  {
    id: 2,
    icon: IoColorPaletteOutline,
    GR: "Darstellung",
    DS_GR: "Passen Sie das Erscheinungsbild an.",
    FA: "ظاهر",
    DS_FA: "ظاهر را تنظیم کنید.",
  },
  {
    id: 3,
    icon: LuShieldCheck,
    GR: "Datenschutz",
    DS_GR: "Ihre Daten und Privatsphäre.",
    FA: "حریم خصوصی",
    DS_FA: "داده‌ها و حریم خصوصی شما.",
  },
  {
    id: 4,
    icon: IoInformationCircleOutline,
    GR: "Über die Anwendung",
    DS_GR: "Version, Informationen und mehr.",
    FA: "درباره برنامه",
    DS_FA: "نسخه، اطلاعات و موارد دیگر.",
  },
];
export const Price = [
  {
    id: 1,
    icon: LiaEuroSignSolid,
    GR: "Neuen Preis hinzufügen",
    DS_GR:
      "Erstellen Sie neue Preise und fügen Sie alle wichtigen Informationen hinzu. Verwalten Sie Ihre Preise einfach und übersichtlich.",
    FA: "افزودن قیمت جدید",
    DS_FA:
      "قیمت‌های جدید ایجاد کنید و تمام اطلاعات مربوطه را وارد نمایید. قیمت‌های خود را به شیوه‌ای ساده و شفاف مدیریت کنید.",
  },
  {
    id: 2,
    icon: GoChecklist,
    GR: "Preis Liste",
    DS_GR:
      "Hier finden Sie alle gespeicherten Preise auf einen Blick. Bearbeiten, ergänzen und verwalten Sie Ihre Preise ganz einfach.",
    FA: "لیست قیمت",
    DS_FA:
      "در اینجا می‌توانید تمام قیمت‌های ذخیره‌شده‌ی خود را یک‌جا مشاهده کنید. قیمت‌هایتان را به‌سادگی ویرایش کنید، موارد جدیدی به آن‌ها بیفزایید و مدیریتشان نمایید.",
  },
  {
    id: 3,
    icon: CgMenuGridO,
    GR: "Vorhandene Rechnungen",
    DS_GR:
      "Greifen Sie auf bereits erstellte Rechnungen zu. Sehen Sie Rechnungsdetails ein und verwalten Sie Ihre bisherigen Abrechnungen.",
    FA: "فاکتورهای موجود",
    DS_FA:
      "به فاکتورهای ایجادشده در گذشته دسترسی پیدا کنید. جزئیات فاکتورها را مشاهده کرده و سوابق صورت‌حساب‌های پیشین خود را مدیریت نمایید.",
  },
  {
    id: 4,
    icon: TfiTimer,
    GR: "Preis Liste der Innung",
    DS_GR:
      "Hier finden Sie die offiziellen Preislisten Ihrer Innung. Nutzen Sie die hinterlegten Preise als Grundlage für Ihre Kalkulationen.",
    FA: "فهرست قیمت‌های صنف",
    DS_FA:
      "در اینجا فهرست‌های رسمی قیمت ارائه‌شده از سوی صنف خود را خواهید یافت. از قیمت‌های مندرج به‌عنوان مبنایی برای محاسبات خود استفاده کنید.",
  },
];
