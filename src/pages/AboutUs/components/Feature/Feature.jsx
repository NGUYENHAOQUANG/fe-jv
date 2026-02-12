import React from "react";
import styles from "./styles.module.scss";

function Feature({ image, title, desc }) {
  const { container, t, d } = styles;
  return (
    <div className={container}>
      <img src={image} alt={title} />
      <h3 className={t}>{title}</h3>
      <p className={d}>{desc}</p>
    </div>
  );
}

export default Feature;
