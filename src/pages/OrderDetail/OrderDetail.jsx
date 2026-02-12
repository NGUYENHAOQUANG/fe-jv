import React from "react";
import styles from "./styles.module.scss";
import Header from "@components/Header/Header";
import Footer from "@components/Footer/Footer";
import OrderList from "./components/OrderDetailList/OrderDetailList";

function OrderDetail() {
  return (
    <div>
      <Header />
      <div style={{ minHeight: "400px" }}>
        <OrderList />
      </div>

      <Footer />
    </div>
  );
}

export default OrderDetail;
