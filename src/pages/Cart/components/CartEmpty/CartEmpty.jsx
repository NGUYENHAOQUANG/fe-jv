import React from "react";
import { BsCart3 } from "react-icons/bs";
import Button from "@components/Button/Button";
import styles from "./styles.module.scss";
import { useNavigate } from "react-router-dom";
function CartEmpty() {
  const { container, title, subTitle } = styles;
  const navigate = useNavigate();
  return (
    <div className={container}>
      <div>
        <BsCart3 size={40} />
      </div>
      <div className={title}>YOUR SHOPPING CART IS EMPTY</div>
      <div className={subTitle}>
        We invite you to get acquainted with an assortment of our shop. Surely
        you can find something for yourself!
      </div>
      <Button content={"return to shop"} onClick={() => navigate("/shop")} />
    </div>
  );
}

export default CartEmpty;
