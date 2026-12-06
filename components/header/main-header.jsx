import classess from "./main-header.module.css";
import { Avatar } from "@mui/material";
import Link from "next/link";
import Navlink from "../links/nav-link";
import DIV from "../motion/DIV";

export default function MainHeader() {
  return (
    <DIV
      initial={{ opacity: 0, x: -40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1, delay: 0.3 }}
    >
      <nav className={classess["main-header"]} aria-label="main-menu-website">
        <div className={classess["main-header-header"]}>
          <Navlink />
        </div>
        <div>
          <Link
            href="/profil"
            className={classess["main-header-link"]}
            aria-label="Benutzerprofil"
            data-tooltip="Benutzerprofil"
          >
            <Avatar
              className={classess["main-footer-avatar"]}
              sx={{
                width: 30,
                height: 30,
              }}
              alt="Benutzerprofilbild"
            />
          </Link>
        </div>
      </nav>
    </DIV>
  );
}
