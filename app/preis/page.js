import classess from "./page.module.css";
import DIV from "@/components/motion/DIV";
import { Features_Price } from "@/data/DATA";

export default function PricePage() {
  return (
    <div className={classess.PricePage}>
      <DIV
        className={classess.Sidebar}
        initial={{ width: 0, opacity: 0 }}
        animate={{ width: 220, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeInOut" }}
      >
        {Features_Price.map((item) => {
          const Icon = item.baceicon;
          return (
            <div key={item.id} className={classess.wrapper}>
              <Icon className={classess.Icon} size={12} />
              <span key={item.id} className={classess.title}>
                {item.title}
              </span>
            </div>
          );
        })}
      </DIV>
      <DIV
        className={classess.MainContent}
        initial={{ width: "100%" }}
        animate={{ width: "calc(100% - 220px)" }}
        transition={{ duration: 0.7, ease: "easeInOut" }}
      >
        MainBar
      </DIV>
    </div>
  );
}
