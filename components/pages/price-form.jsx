import classess from "./price-form.module.css";
import { FaRegBell } from "react-icons/fa";
import { IoSearchOutline } from "react-icons/io5";
import Edit from "@/assets/images/edit.png";
import Image from "next/image";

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
            <Image src={Edit} alt="bearbeiten" />
            <h1 className={classess["bodi-header-title-text"]}>
              {encodedSlug}
            </h1>
          </div>
          <div className={classess["bodi-header-info"]}>2</div>
        </div>
      </section>
      <footer className={classess.footer}>{/* Footer content */}</footer>
    </main>
  );
}
