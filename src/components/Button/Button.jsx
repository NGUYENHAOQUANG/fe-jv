import React from "react";
import styles from "./styles.module.scss";
import classNames from "classnames";

export default function Button({ content, isPrimary = true, ...props }) {
  const { btn, primaryBtn, secondaryBtn } = styles;
  return (
    <button
      className={classNames(
        btn,
        { [primaryBtn]: isPrimary },
        { [secondaryBtn]: !isPrimary }
      )}
      {...props}
    >
      {content}
    </button>
  );
}
