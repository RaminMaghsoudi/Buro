"use client";

import SideBar from "./side-bar";
import { useContext } from "react";
import { Context } from "../context/Context";
import classess from "./setting-sidebar.module.css";
import { Setting } from "@/data/DATA";
import Link from "next/link";
import { IoChevronDownOutline } from "react-icons/io5";
import { IoSettingsOutline } from "react-icons/io5";

export default function SettingSidebar() {
  const { decodedpath } = useContext(Context);

  return (
    <SideBar decodedpath={decodedpath}>
      <div className={classess["header-search"]}>
        <IoSettingsOutline className={classess.IoSettingsOutline} size={25} />
        <span className={classess.maintitle}>Einstellungen</span>
      </div>
      {Setting.map((item) => {
        const Icon = item.icon;
        const isActive = item.title === decodedpath.split("/")[2];
        return (
          <Link
            href={`/einstellungen/${item.title}`}
            key={item.id}
            className={`${classess.wrapper} ${isActive ? classess.active : ""}`}
          >
            <div className={classess.mainicon}>
              <div className={classess.mi}>
                <Icon
                  className={classess.Icon}
                  size={item.id === 3 || item.id === 5 ? 20 : 18}
                />
              </div>
            </div>
            <div className={classess.main}>
              <span className={classess.title}>{item.title}</span>
              <span className={classess.description}>{item.description}</span>
            </div>
            <div className={classess.subicon}>
              <IoChevronDownOutline
                className={classess.IoChevronDownOutline}
                size={12}
              />
            </div>
          </Link>
        );
      })}
    </SideBar>
  );
}
