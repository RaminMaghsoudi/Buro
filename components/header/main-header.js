import { main_context, main_header } from "../context/Context";
import Navlink from "../links/nav-link";
import classess from "./main-header.module.css";
import Link from "next/link";
import { Avatar } from "@mui/material";
import DIV from "../motion/DIV";

export default async function MainHeader() {
  return (
    <DIV
      className={classess["main-header"]}
      initial={{ opacity: 0, x: -40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1, delay: 0.3 }}
    >
      <div className={classess["main-header-menu"]}>
        <Navlink />
      </div>
      <div>
        <Link href="/profil" className={classess["main-header-link"]}>
          <Avatar
            className={classess["main-footer-avatar"]}
            sx={{
              width: 30,
              height: 30,
            }}
            alt={main_context[5].GR}
          />
        </Link>
      </div>
    </DIV>
  );
}
