import classess from "./price-form.module.css";
import { FaRegBell } from "react-icons/fa";
import { IoSearchOutline } from "react-icons/io5";
import Edit from "@/assets/images/edit.png";
import list from "@/assets/images/list.png";
import empty from "@/assets/images/empty.jpg";
import Image from "next/image";
import { BsExclamationLg } from "react-icons/bs";
import PriceFormDetect from "../form/price-form";
import AccordionMenu from "../menu/accordion-menu";
import PriceTables from "../table/price-table";
import { getAllPrices } from "../../lib/preactions";

export default async function PriceForm({ encodedSlug }) {
  const GetAllPrices = await getAllPrices();
  const lastPrice = GetAllPrices[GetAllPrices.length - 1];

  return (
    <main className={classess.wrapper}>
      <header className={classess.header}>
        <div className={classess["header-title"]}>
          <div className={classess["header-title-line"]}></div>
          <div className={classess["header-title-text"]}>
            <h1 className={classess["header-title-title"]}>Newun Preis</h1>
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
          <PriceFormDetect encodedSlug={encodedSlug} />
        </div>
      </section>
      <footer
        className={classess.footer}
        style={{
          justifyContent: GetAllPrices.length === 0 ? "center" : "flex-start",
        }}
      >
        {GetAllPrices.length === 0 ? (
          <>
            <Image src={empty} alt="Empty" width={120} height={76} />
            <span className={classess.emptyText}>
              Keine Preisliste vorhanden
            </span>
            <span className={classess.emptysubText1}>
              Sie haben noch keine aktuelle Preisliste gespeichert.
            </span>
            <span className={classess.emptysubText2}>
              Fügen Sie jetzt eine neue Preisliste hinzum, um loszulegen.
            </span>
          </>
        ) : (
          <>
            <div className={classess["footer-header"]}>
              <div className={classess["footer-header-title"]}>
                <Image src={list} alt="listen" width={35} height={35} />
                <h1 className={classess["footer-header-title-text"]}>
                  Aktuelle Preisliste{" "}
                  <span className={classess["footer-header-title-text-"]}>
                    {GetAllPrices.length === 0 ? null : lastPrice.service}
                  </span>
                </h1>
              </div>
              <div className={classess["footer-header-info"]}>
                <AccordionMenu />
              </div>
            </div>
            <PriceTables status={0} GetAllPrices={GetAllPrices} />
          </>
        )}
      </footer>
    </main>
  );
}
