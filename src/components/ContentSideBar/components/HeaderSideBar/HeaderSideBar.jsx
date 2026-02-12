import React from "react";
import styles from "./Styles.module.scss";

function HeaderSideBar({ icon, title }) {
  const { container, titles } = styles;
  return (
    <div className={container}>
      {icon}
      <div className={titles}>{title}</div>
    </div>
  );
}

export default HeaderSideBar;
