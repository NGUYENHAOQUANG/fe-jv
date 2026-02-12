import React from "react";
import styles from "./styles.module.scss";

const TableLoading = () => {
  return (
    <div className={styles.loaderContainer}>
      <div className={styles.dualRing}></div>
    </div>
  );
};

export default TableLoading;
