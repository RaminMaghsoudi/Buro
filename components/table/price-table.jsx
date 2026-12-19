import styles from "./price-table.module.css";
import { IoMdCheckmark } from "react-icons/io";

export default function PriceTables({ status, GetAllPrices }) {
  return (
    <div className={styles.container}>
      <div className={`${styles.grid} ${styles.tableHeader}`}>
        <div>#</div>
        {/* <div>Leistung.</div> */}
        <div>Leistungsart.</div>
        <div>Preis.</div>
        <div>Beschreibung.</div>
        <div>Status</div>
        <div>Aktionen</div>
      </div>
      <div
        className={
          status === 1
            ? styles.scrollArea
            : `${styles.scrollAreastatus} ${styles.scrollArea}`
        }
      >
        {GetAllPrices.map((item, index) => (
          <div className={`${styles.grid} ${styles.tableRow}`} key={item.id}>
            <div className={styles.number}>{index + 1}</div>
            {/* <div className={styles.service}>{item.service}</div> */}
            <div className={styles.service_type}>{item.service_type}</div>
            <div className={styles.price}>
              {Number(item.pricevalue).toLocaleString("en-US")}
            </div>
            <div className={styles.description}>{item.description}</div>
            <div>
              <span
                className={
                  item.status === "Aktiv" ? styles.active : styles.inactive
                }
              >
                <IoMdCheckmark className={styles.IoMdCheckmark} />
                {item.status}
              </span>
            </div>
            <div className={styles.actions}>
              <button title="Bearbeiten">✎</button>
              <button title="Löschen">×</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
