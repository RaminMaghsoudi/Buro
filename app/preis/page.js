import classess from "./page.module.css";
import DIV from "@/components/motion/DIV";
import { Constant, Features_Price } from "@/data/DATA";
import Link from "next/link";

export default function PricePage() {
  return (
    <main className={classess.PricePage}>
      <nav className={classess.Sidebar} aria-label={Constant[0].GR}>
        <DIV
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 220, opacity: 1 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
        >
          <div className={classess["header-search"]}></div>
          {Features_Price.map((item) => {
            const Icon = item.baceicon;
            return (
              <Link
                href={`${item.href}/${item.title}`}
                key={item.id}
                className={classess.wrapper}
              >
                <Icon className={classess.Icon} size={10} />
                <span key={item.id} className={classess.title}>
                  {item.title}
                </span>
              </Link>
            );
          })}
        </DIV>
      </nav>
      <DIV
        className={classess.MainContent}
        initial={{ width: "100%" }}
        animate={{ width: "calc(100% - 220px)" }}
        transition={{ duration: 0.7, ease: "easeInOut" }}
      >
        MainBar
      </DIV>
    </main>
  );
}
