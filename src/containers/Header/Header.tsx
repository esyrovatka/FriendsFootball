import type { FC } from "react";
import styles from "./header.module.scss";
import { ROUTES_LINK } from "../../types/app.type";
import { NavLink } from "react-router-dom";
const Header: FC = () => {
  const navLinks = [
    {
      label: "Dashboard",
      link: ROUTES_LINK.DASHBOARD,
    },

    {
      label: "Home",
      link: ROUTES_LINK.HOME,
    },

    {
      label: "About",
      link: ROUTES_LINK.ABOUT,
    },
  ];

  return (
    <div className={styles.header}>
      <div className={styles.header__nav}>
        {navLinks.map(item => (
          <NavLink
            to={item.link}
            key={item.link}
            className={({ isActive }) => `${styles["header__nav-item"]} ${isActive ? styles["header__nav-item--active"] : ""}`}
          >
            {item.label}
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default Header;
