import classess from "./price-form.module.css";
import { FaRegBell } from "react-icons/fa";
import { IoSearchOutline } from "react-icons/io5";

export default async function PriceForm({ encodedSlug }) {
  return (
    <main className={classess.wrapper}>
      <header className={classess.header}>
        <div className={classess["header-title"]}>
          <div className={classess["header-title-line"]}></div>
          <div className={classess["header-title-text"]}>
            <h1 className={classess["header-title-title"]}>{encodedSlug}</h1>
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
        {/* Price content */}
      </section>
      <footer className={classess.footer}>{/* Footer content */}</footer>
    </main>
  );
}
