import React from "react";
import styles from "./styles.module.scss";

function TrendingButton({ children, onClick }) {
  const { btn } = styles;

  return (
    <button className={btn} onClick={onClick}>
      {children}
    </button>
  );
}

export default TrendingButton;
