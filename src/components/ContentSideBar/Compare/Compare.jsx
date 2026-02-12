import React from "react";
import HeaderSideBar from "../components/HeaderSideBar/HeaderSideBar";
import { TfiReload } from "react-icons/tfi";
import styles from "./styles.module.scss";
import ItemProduct from "../components/ItemProduct/ItemProduct";
import Button from "../../Button/Button";
function Compare() {
  const { container } = styles;
  return (
    <div className={container}>
      <div>
        <HeaderSideBar icon={<TfiReload size={25} />} title={"Compare"} />
        <div></div>
      </div>

      <Button content={"View Compare"} />
    </div>
  );
}

export default Compare;
