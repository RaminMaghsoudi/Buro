"use client";

import Link from "next/link";
import classess from "./nav-link.module.css";
import { usePathname } from "next/navigation";
import { main_header } from "../context/Context";

export default function Navlink() {
  const path = usePathname();

  return (
    <>
      {main_header.map(({ id, href, label, icon: Icon }) => {
        return (
          <Link
            key={href}
            href={href}
            className={classess["main-header-link"]}
            aria-label={label}
            data-tooltip={label}
          >
            <Icon
              className={
                path.startsWith(href) && id !== 0
                  ? `${classess["main-header-icon"]} ${classess.active}`
                  : classess["main-header-icon"]
              }
              aria-hidden="true"
              focusable="false"
              size={
                id === 0
                  ? 19
                  : id === 1
                    ? 18
                    : id === 2
                      ? 21
                      : id === 3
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
