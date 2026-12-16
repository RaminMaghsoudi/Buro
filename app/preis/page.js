import classess from "./page.module.css";
import DIV from "@/components/motion/DIV";
import { HiOutlineRectangleGroup } from "react-icons/hi2";
import { Features_Price } from "@/data/DATA";
import Link from "next/link";

export default function PricePage() {
  return (
    <DIV
      className={classess.MainContent}
      initial={{ width: "100%" }}
      animate={{ width: "calc(100% - 220px)" }}
      transition={{ duration: 0.7, ease: "easeInOut" }}
    >
      <HiOutlineRectangleGroup
        className={classess.HiOutlineRectangleGroup}
        size={40}
      />
      <span className={classess.title}>Willkommen bei BÜROAT</span>
      <span className={classess.subtitle}>
        Ihre zentrale Arbeitsumgebung für Büroautomation
      </span>
      <div className={classess.cards}>
        {Features_Price.map((item, index) => {
          const Icon = item.icon;
          return (
            <Link
              href={`${item.href}/${item.title}`}
              className={classess.card}
              key={index}
            >
              <div className={classess.icon}>
                <Icon />
              </div>

              <div className={classess.content}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>

              <span className={classess.arrow}>↗</span>
            </Link>
          );
        })}
      </div>
    </DIV>
  );
}
