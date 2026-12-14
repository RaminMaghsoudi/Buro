"use client";

import { Constant, Features_Price } from "@/data/DATA";
import DIV from "../motion/DIV";
import classess from "./setting-sidebar.module.css";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SettingSidebar() {
  const path = usePathname();
  const decodedpath = decodeURIComponent(path);

  return (
    <nav className={classess.Sidebar} aria-label={Constant[0].GR}>
      <DIV
        initial={{ width: 0, opacity: 0 }}
        animate={{ width: 220, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeInOut" }}
      ></DIV>
    </nav>
  );
}
