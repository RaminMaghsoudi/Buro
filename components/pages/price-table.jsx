import classess from "./price-table.module.css";
import { IoSearchOutline } from "react-icons/io5";
import { FaRegBell } from "react-icons/fa";
import Edit from "@/assets/images/edit.png";
import Image from "next/image";
import PriceListCategories from "../menu/price-list-categories";
import PriceListSort from "../menu/price-list-sort";
import { GoEye } from "react-icons/go";
import { GoEyeClosed } from "react-icons/go";
import PriceTables from "../table/price-table";
import { GoDatabase } from "react-icons/go";
import { TfiMenuAlt } from "react-icons/tfi";

export default function PriceTable({ encodedSlug }) {
  return (
    <main className={classess.wrapper}>
      <header className={classess.header}>
        <div className={classess["header-title"]}>
          <Image src={Edit} alt="bearbeiten" width={35} height={35} />
          <div className={classess["header-title-text"]}>
            <h1 className={classess["header-title-title"]}>Preis</h1>
            <p className={classess["header-title-subtitle"]}>
              Verwalten Sie Ihre Preise, Artikel und Kategorien.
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
      <header className={classess.subheader}>
        <PriceListCategories />
        <PriceListSort />
      </header>
      <section className={classess.bodi}>
        <div className={classess.items}>
          <div className={classess["items-header"]}>
            <div className={classess["items-header-title"]}>
              <div className={classess.GoEye}>
                <GoEye size={22} />
              </div>
              <h1 className={classess["items-header-title-text"]}>
                Aktuelle Preisliste
              </h1>
            </div>
            <div className={classess["items-header-total"]}>
              <div className={classess["total-items"]}>
                <div className={classess.TfiMenuAlt}>
                  <TfiMenuAlt />
                </div>
                <div className={classess["total-items-text"]}>
                  <span className={classess["total-items-text-up"]}>
                    Anzahl der Artikel
                  </span>
                  <span className={classess["total-items-text-down"]}>24</span>
                </div>
              </div>
              <div className={classess["total-value"]}>
                <div className={classess.GoDatabase}>
                  <GoDatabase />
                </div>
                <div className={classess["total-value-text"]}>
                  <span className={classess["total-value-text-up"]}>
                    Gesamtwert
                  </span>
                  <span className={classess["total-value-text-down"]}>
                    895,000 T
                  </span>
                </div>
              </div>
            </div>
          </div>
          <PriceTables status={1} />
        </div>
        <div className={classess.items}>
          <div className={classess["items-header"]}>
            <div className={classess["items-header-title"]}>
              <div className={classess.GoEye}>
                <GoEye size={22} />
              </div>
              <h1 className={classess["items-header-title-text"]}>
                Aktuelle Preisliste
              </h1>
            </div>
            <div className={classess["items-header-total"]}>
              <div className={classess["total-items"]}>
                <div className={classess.TfiMenuAlt}>
                  <TfiMenuAlt />
                </div>
                <div className={classess["total-items-text"]}>
                  <span className={classess["total-items-text-up"]}>
                    Anzahl der Artikel
                  </span>
                  <span className={classess["total-items-text-down"]}>24</span>
                </div>
              </div>
              <div className={classess["total-value"]}>
                <div className={classess.GoDatabase}>
                  <GoDatabase />
                </div>
                <div className={classess["total-value-text"]}>
                  <span className={classess["total-value-text-up"]}>
                    Gesamtwert
                  </span>
                  <span className={classess["total-value-text-down"]}>
                    895,000 T
                  </span>
                </div>
              </div>
            </div>
          </div>
          <PriceTables status={1} />
        </div>
      </section>
    </main>
  );
}
