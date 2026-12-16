import DIV from "@/components/motion/DIV";
import classess from "./page.module.css";

export default function SettingPage() {
  return (
    <DIV
      className={classess.MainContent}
      initial={{ width: "100%" }}
      animate={{ width: "calc(100% - 400px)" }}
      transition={{ duration: 0.7, ease: "easeInOut" }}
    >
      MainBar200
    </DIV>
  );
}
