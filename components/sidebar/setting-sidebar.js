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
      {Setting.map((item) => {
        const Icon = item.icon;
        const isActive = item.title === decodedpath.split("/")[2];
        return (
          <Link
            href={`/einstellungen/${item.title}`}
            key={item.id}
            className={classess.wrapper}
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
      {/* <div className={classess["header-search"]}></div>
      {Setting.map((item) => {
        const Icon = item.icon;
        const isActive = item.title === decodedpath.split("/")[2];
        return (
          <Link
            href={`${item.href}/${item.title}`}
            key={item.id}
            className={`${classess.wrapper} ${isActive ? classess.active : ""}`}
          >
            <div className={classess.mainIcon}>
              <Icon
                className={classess.mainicon}
                size={item.id === 1 ? 15 : 18}
              />
            </div>
            <div className={classess.main}>
              <span key={item.id} className={classess.title}>
                {item.title}
              </span>
            </div>
            <div className={classess.subIcon}>
              <IoChevronDownOutline className={classess.subicon} size={10} />
            </div>
          </Link>
        );
      })} */}
    </SideBar>
  );
}
