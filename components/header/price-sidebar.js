"use client";

import { Constant, Features_Price } from "@/data/DATA";
import DIV from "../motion/DIV";
import classess from "./price-sidebar.module.css";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function PriceSidebar() {
  const path = usePathname();
  const decodedpath = decodeURIComponent(path);

  return (
    <nav className={classess.Sidebar} aria-label={Constant[0].GR}>
      <DIV
        initial={{ width: 0, opacity: 0 }}
        animate={{ width: 220, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeInOut" }}
      >
        <div className={classess["header-search"]}></div>
        {Features_Price.map((item) => {
          const Icon = item.baceicon;
          const isActive = item.title === decodedpath.split("/")[2];
          return (
            <Link
              href={`${item.href}/${item.title}`}
              key={item.id}
              className={`${classess.wrapper} ${
                isActive ? classess.active : ""
              }`}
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
  );
}
