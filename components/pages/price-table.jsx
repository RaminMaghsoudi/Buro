import classess from "./price-table.module.css";
import { IoSearchOutline } from "react-icons/io5";
import { FaRegBell } from "react-icons/fa";
import Edit from "@/assets/images/edit.png";
import Image from "next/image";
import PriceListCategories from "../menu/price-list-categories";
import PriceListSort from "../menu/price-list-sort";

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
      <section className={classess.bodi}></section>
    </main>
  );
}
