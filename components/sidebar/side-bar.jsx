"use client";

import classess from "./side-bar.module.css";
import { Constant } from "@/data/DATA";
import DIV from "../motion/DIV";

export default function SideBar({ children, decodedpath }) {
  return (
    <nav className={classess.Sidebar} aria-label={Constant[0].GR}>
      <DIV
        initial={{ width: 0, opacity: 0 }}
        animate={{
          width: decodedpath.startsWith("/einstellungen") ? 400 : 220,
          opacity: 1,
        }}
        transition={{ duration: 0.7, ease: "easeInOut" }}
      >
        {children}
      </DIV>
    </nav>
  );
}
