import classess from "./side-bar.module.css";
import { Constant } from "@/data/DATA";

export default function SideBar() {
  return <nav className={classess.Sidebar} aria-label={Constant[0].GR}></nav>;
}
