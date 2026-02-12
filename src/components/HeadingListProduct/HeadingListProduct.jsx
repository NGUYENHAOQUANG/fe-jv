import React from "react";
import MainLayout from "../Layout/Layout";
import CountdownTime from "../countdownTime/CountdownTime";
import styles from "./styles.module.scss";
import CountdownBanner from "../CountdownBanner/CountdownBanner";
import { ProductItems } from "../ProductItems/ProductItems ";
export default function HeadingListProduct({ data }) {
  const { container, containerItem, containerCountDown } = styles;

  return (
    <MainLayout>
      <div className={container}>
        <div className={containerCountDown}>
          <CountdownBanner />
        </div>

        <div className={containerItem}>
          {data.map((items) => (
            <ProductItems
              key={items.id}
              src={items.images[0]}
              prevSrc={items.images[1]}
              name={items.name}
              prices={items.price}
              details={items}
            />
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
