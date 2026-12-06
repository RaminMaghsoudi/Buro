"use client";

import Link from "next/link";
import classess from "./nav-link.module.css";
import { usePathname } from "next/navigation";
import { menuItems } from "@/data/DATA";

export default function Navlink() {
  const path = usePathname();

  return (
    <>
      {menuItems.map(({ id, href, label, icon: Icon }) => {
        return (
          <Link
            key={href}
            href={id !== 6 ? href : ""}
            className={
              path.startsWith(href)
                ? `${classess["main-header-link"]} ${classess.active}`
                : classess["main-header-link"]
            }
            aria-label={label}
            data-tooltip={label}
          >
            <Icon
              className={classess["main-header-icon"]}
              aria-hidden="true"
              focusable="false"
              size={
                id === 1
                  ? 19
                  : id === 2
                    ? 18
                    : id === 3
                      ? 21
                      : id === 4
                        ? 20
                        : 20
              }
            />
          </Link>
        );
      })}
    </>
  );
}
