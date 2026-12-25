import { RiHome8Line } from "react-icons/ri";
import { IoPricetagsOutline } from "react-icons/io5";
import { LiaFileInvoiceSolid } from "react-icons/lia";
import { BiTask } from "react-icons/bi";
import { MdOutlineAccountBalance } from "react-icons/md";
import { IoSettingsOutline } from "react-icons/io5";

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
];
