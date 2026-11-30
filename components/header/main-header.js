import Link from "next/link";
import classess from "./main-header.module.css";
import icon from "@/app/icon.png";
import Image from "next/image";
import { menus } from "@/data/DATA";
import NavLink from "../link/nav-link";
import { Avatar } from "@mui/material";
import LanguageSwitcher from "../button/LanguageSwitcher";

export default function MainHeader() {
  return (
    <header className={classess["main-header"]}>
      <section className={classess["main-header-logo"]}>
        <Link href="/" className={classess["main-header-logo-link"]}>
          <Image src={icon} alt="" width={45} height={48} />
          <section className={classess["main-header-logo-title"]}>
            <span>B</span>
            <span className={classess["main-header-logo-title-u"]}>Ü</span>
            <span>ROAUT</span>
          </section>
        </Link>
      </section>
      <nav className={classess["main-header-menu"]}>
        <ul>
          {menus.map((menu) => {
            const Icon = menu.icon;
            return (
              <NavLink key={menu.href} href={menu.href}>
                <Icon size={22} />
                <br />
                {menu.title}
              </NavLink>
            );
          })}
        </ul>
      </nav>
      <section className={classess["main-header-profile"]}>
        <Avatar className={classess["main-header-profile-avatar"]} />
        <span className={classess["main-header-profile-user"]}>UNBEKANNT</span>
        <LanguageSwitcher />
      </section>
    </header>
  );
}
