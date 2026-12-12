import classess from "./price-form.module.css";
import { FaRegBell } from "react-icons/fa";
import { IoSearchOutline } from "react-icons/io5";
import Edit from "@/assets/images/edit.png";
import list from "@/assets/images/list.png";
import Image from "next/image";
import { BsExclamationLg } from "react-icons/bs";
import PriceFormDetect from "../form/price-form";
import AccordionMenu from "../menu/accordion-menu";

export default async function PriceForm({ encodedSlug }) {
  return (
    <main className={classess.wrapper}>
      <header className={classess.header}>
        <div className={classess["header-title"]}>
          <div className={classess["header-title-line"]}></div>
          <div className={classess["header-title-text"]}>
            <h1 className={classess["header-title-title"]}>Preis</h1>
            <p className={classess["header-title-subtitle"]}>
              Verwalten und bearbeiten Sie Ihre Dienstleistungspreise.
            </p>
          </div>
        </div>
        <div className={classess["header-search"]}>
          <div className={classess["search-wrapper"]}>
            <IoSearchOutline size={18} />
            <input
              type="text"
              placeholder="Suche nach Dienstleistung ..."
              aria-label="Suchen"
            />
          </div>
          <div className={classess["notification-wrapper"]}>
            <FaRegBell size={21} className={classess["header-bell"]} />
            <span className={classess["notification-badge"]}></span>
          </div>
        </div>
      </header>
      <section className={classess.bodi} aria-label="Dienstleistungspreise">
        <div className={classess["bodi-header"]}>
          <div className={classess["bodi-header-title"]}>
            <Image src={Edit} alt="bearbeiten" width={35} height={35} />
            <h1 className={classess["bodi-header-title-text"]}>
              {encodedSlug}
            </h1>
          </div>
          <div className={classess["bodi-header-info"]}>
            <BsExclamationLg size={13} className={classess.BsExclamationLg} />
            <h3 className={classess["bodi-header-info-text"]}>
              Füllen Sie die folgenden Felder aus, um einen neuen Preis zu
              speichern.
            </h3>
          </div>
        </div>
        <div className={classess["bodi-form"]}>
          <PriceFormDetect />
        </div>
      </section>
      <footer className={classess.footer}>
        <div className={classess["footer-header"]}>
          <div className={classess["footer-header-title"]}>
            <Image src={list} alt="listen" width={35} height={35} />
            <h1 className={classess["footer-header-title-text"]}>
              Aktuelle Preisliste
            </h1>
          </div>
          <div className={classess["footer-header-info"]}>
            <AccordionMenu />
          </div>
        </div>
        <div className={classess["footer-table"]}>
          <table className={classess.table}>
            <thead>
              <tr>
                <th className={classess.number}>#</th>
                <th className={classess["table-title"]}>Leistung.</th>
                <th className={classess["table-subtitle"]}>Leistungsart.</th>
                <th className={classess["table-price"]}>Preis.</th>
                <th className={classess["table-desc"]}>Beschreibung.</th>
                <th className={classess["table-status"]}>Status</th>
                <th className={classess["table-activity"]}>Aktionen</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={classess.number}>#</td>
                <td className={classess["table-title"]}>Leistung.</td>
                <td className={classess["table-subtitle"]}>Leistungsart.</td>
                <td className={classess["table-price"]}>Preis.</td>
                <td className={classess["table-desc"]}>Beschreibung.</td>
                <td className={classess["table-status"]}>Status</td>
                <td className={classess["table-activity"]}>Aktionen</td>
              </tr>
            </tbody>
          </table>
        </div>
      </footer>
    </main>
  );
}
