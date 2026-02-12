import React from "react";
import styles from "./styles.module.scss";
import MainLayout from "../Layout/Layout";
import { ProductItems } from "../ProductItems/ProductItems ";
const PopularProduct = ({ data }) => {
  const { container } = styles;
  return (
    <MainLayout>
      <div className={container}>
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
    </MainLayout>
  );
};

export default PopularProduct;
