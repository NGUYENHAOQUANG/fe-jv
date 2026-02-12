// src/pages/Cart/components/PaySuccess/PaySuccess.jsx
import Lottie from "lottie-react";
import animationData from "../../assets/completed.json";
import Button from "@components/Button/Button";
import styles from "./styles.module.scss";
import { useNavigate } from "react-router-dom";
import Header from "@components/Header/Header";
import Footer from "@components/Footer/Footer";

function PaySuccess() {
  const { btnBox, container } = styles;
  const navigate = useNavigate();

  return (
    <>
      <Header />
      <div className={container}>
        <h1>Đặt hàng thành công!</h1>
        <Lottie
          animationData={animationData}
          loop={true}
          autoplay={true}
          style={{ width: 150, height: 150, margin: "20px auto" }}
        />
        <p style={{ marginBottom: "20px" }}>Cảm ơn bạn đã mua hàng!</p>
        <div className={btnBox}>
          <Button
            content={"Order details"}
            isPrimary={true}
            onClick={() => navigate("/OrderDetail")}
          ></Button>
          <Button
            content={"Continue shopping"}
            isPrimary={false}
            onClick={() => navigate("/Shop")}
          ></Button>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default PaySuccess;
