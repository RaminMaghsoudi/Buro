import classess from "./page.module.css";
import DIV from "@/components/motion/DIV";

export default function PricePage() {
  return (
    <DIV
      className={classess.MainContent}
      initial={{ width: "100%" }}
      animate={{ width: "calc(100% - 220px)" }}
      transition={{ duration: 0.7, ease: "easeInOut" }}
    >
      MainBar100
    </DIV>
  );
}
