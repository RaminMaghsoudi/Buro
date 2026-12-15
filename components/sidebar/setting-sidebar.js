"use client";

import SideBar from "./side-bar";
import { useContext } from "react";
import { Context } from "../context/Context";
import classess from "./setting-sidebar.module.css";
import { Setting } from "@/data/DATA";
import Link from "next/link";
import { IoChevronDownOutline } from "react-icons/io5";

export default function SettingSidebar() {
  const { decodedpath } = useContext(Context);

  return (
    <SideBar decodedpath={decodedpath}>
      <div className={classess["header-search"]}></div>
      {Setting.map((item) => {
        const Icon = item.icon;
        const isActive = item.title === decodedpath.split("/")[2];
        return (
          <Link
            href={`${item.href}/${item.title}`}
            key={item.id}
            className={`${classess.wrapper} ${isActive ? classess.active : ""}`}
          >
            <Icon className={classess.Icon} size={18} />
            <span key={item.id} className={classess.title}>
              {item.title}
            </span>
            <IoChevronDownOutline className={classess.Icon} size={10} />
          </Link>
        );
      })}
    </SideBar>
  );
}
