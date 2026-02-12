import React from "react";
import styles from "./styles.module.scss";
import Image_Banner from "@/assets/icons/images/Banner_OurShop.webp";
import CountdownTime from "@/components/countdownTime/CountdownTime";
import { useContext } from "react";
import { OurShopContext } from "@contexts/OurShopProvider";
function Banner() {
  const { container } = styles;
  const targetDate = new Date();
  targetDate.setMonth(targetDate.getMonth() + 1);

  return (
    <>
      <div className={container}>
        <CountdownTime targetDate={targetDate} />
      </div>
    </>
  );
}

export default Banner;
