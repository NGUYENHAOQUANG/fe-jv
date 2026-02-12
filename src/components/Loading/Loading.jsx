import React from "react";
import styles from "./styles.module.scss";
import { AiOutlineLoading3Quarters } from "react-icons/ai";

function Loading() {
  const { container, iconLoading } = styles;
  return (
    <div className={container}>
      <AiOutlineLoading3Quarters className={iconLoading} />
    </div>
  );
}

export default Loading;
