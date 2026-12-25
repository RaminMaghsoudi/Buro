import { main_header } from "../context/Context";
import Navlink from "../links/nav-link";
import classess from "./main-header.module.css";
import { headers } from "next/headers";
import Link from "next/link";

export default async function MainHeader() {
  const headersList = await headers();
  const pathname = headersList.get("x-pathname");

  return (
    <nav className={classess["main-header"]}>
      <div className={classess["main-header-menu"]}>
        <Navlink />
      </div>
    </nav>
  );
}
