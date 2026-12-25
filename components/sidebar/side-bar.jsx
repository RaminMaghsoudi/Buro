"use client";

import SideBarHeader from "../header/side-bar-header";
import DIV from "../motion/DIV";
import classess from "./side-bar.module.css";
import { usePathname } from "next/navigation";
import { main_header, Setting, Price } from "../context/Context";
import Link from "next/link";
import { IoChevronDownOutline } from "react-icons/io5";

export default function Sidebar() {
  const path = usePathname();
  const decodedpath = decodeURIComponent(path);
  const pageName = decodedpath.split("/").filter(Boolean)[0];
  const currentPage = main_header.find((item) => item.label === pageName);
  const Icon = currentPage?.icon;

  return (
    <DIV
      className={classess.Sidebar}
      initial={{ width: 0, opacity: 0 }}
      animate={{
        width: 280,
        opacity: 1,
      }}
      transition={{ duration: 0.7, ease: "easeInOut" }}
    >
      <SideBarHeader Icon={Icon} currentPage={currentPage} />
      {currentPage?.id === 5 &&
        Setting.map((item) => {
          const Icon = item.icon;
          const isActive = item.GR === decodedpath.split("/")[2];
          return (
            <Link
              key={item.id}
              href={`/einstellungen/${item.GR}`}
              className={`${classess.wrapperLink} ${
                isActive ? classess.active : ""
              }`}
            >
              <div className={classess.wrapperIcon}>
                <Icon
                  size={
                    item.id === 2 || item.id === 3 || item.id === 4 ? 20 : 18
                  }
                />
              </div>
              <div className={classess.title}>
                <span className={classess.titleText}>{item.GR}</span>
                <span className={classess.description}>{item.DS_GR}</span>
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
      {currentPage?.id === 1 &&
        Price.map((item) => {
          const Icon = item.icon;
          const isActive = item.GR === decodedpath.split("/")[2];
          return (
            <Link
              key={item.id}
              href={`/preis/${item.GR}`}
              className={`${classess.wrapperLink} ${
                isActive ? classess.active : ""
              }`}
            >
              <div className={classess.wrapperIcon}>
                <Icon
                  size={
                    item.id === 2 || item.id === 3 || item.id === 4 ? 20 : 18
                  }
                />
              </div>
              <div className={classess.title}>
                <span className={classess.titleText}>{item.GR}</span>
                <span className={classess.description}>{item.DS_GR}</span>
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
    </DIV>
  );
}
