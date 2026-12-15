"use client";

import { Features_Price } from "@/data/DATA";
import classess from "./price-sidebar.module.css";
import Link from "next/link";
import SideBar from "./side-bar";
import { useContext } from "react";
import { Context } from "../context/Context";

export default function PriceSidebar() {
  const { decodedpath } = useContext(Context);

  return (
    <SideBar decodedpath={decodedpath}>
      <div className={classess["header-search"]}></div>
      {Features_Price.map((item) => {
        const Icon = item.baceicon;
        const isActive = item.title === decodedpath.split("/")[2];
        return (
          <Link
            href={`${item.href}/${item.title}`}
            key={item.id}
            className={`${classess.wrapper} ${isActive ? classess.active : ""}`}
          >
            <Icon className={classess.Icon} size={10} />
            <span key={item.id} className={classess.title}>
              {item.title}
            </span>
          </Link>
        );
      })}
    </SideBar>
  );
}
