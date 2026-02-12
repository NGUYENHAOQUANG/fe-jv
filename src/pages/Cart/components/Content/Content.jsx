import { useContext } from "react";
import Button from "@components/Button/Button";
import styles from "./styles.module.scss";
import data from "./data";
import { SideBarContext } from "@contexts/SideBarProvider";
import { useNavigate } from "react-router-dom";
import { StepperContext } from "@contexts/StepperProvider";
import { formatCurrency } from "@/utils/helper"; // Import formatCurrency

function Content() {
  const {
    container,
    btnContainer,
    title,
    totalContainer,
    tableTotal,
    topLeft,
    topRight,
    bottomLeft,
    bottomRight,
    methodPaymentContainer,
    imgPaymentContainer,
    titlePayment,
    subTitlePayment,
  } = styles;

  const { listProduct } = useContext(SideBarContext);
  const navigate = useNavigate();
  const { setCurrentStep } = useContext(StepperContext);
  const totalValue = listProduct.reduce((acc, currValue) => {
    return acc + currValue.total;
  }, 0);
  return (
    <div className={container}>
      <div className={totalContainer}>
        <div className={title}>
          <p>Cart totals</p>
        </div>
        <table className={tableTotal}>
          <tbody>
            <tr>
              <td className={topLeft}>Subtotal</td>
              {/* Format tiền */}
              <td className={topRight}>{formatCurrency(totalValue)}</td>
            </tr>
            <tr>
              <td className={bottomLeft}>Total</td>
              {/* Format tiền */}
              <td className={bottomRight}>{formatCurrency(totalValue)}</td>
            </tr>
          </tbody>
        </table>
        <div className={btnContainer}>
          <Button
            content={"Process to checkout"}
            onClick={() => setCurrentStep(2)}
          ></Button>
          <Button
            onClick={() => navigate("/shop")}
            content={"Continue to Shopping"}
            isPrimary={false}
          ></Button>
        </div>
      </div>
      <div className={methodPaymentContainer}>
        <div className={imgPaymentContainer}>
          <div className={titlePayment}>GUARANTEED SAFE CHECKOUT</div>
          {data.map((item) => (
            <img
              style={{
                width: "50px",
                height: "30px",
                border: "1px solid #e1e1e1",
              }}
              key={item.id}
              src={item.img}
              alt={item.id}
            />
          ))}
        </div>
        <div className={subTitlePayment}>Your payment is 100% secure</div>
      </div>
    </div>
  );
}

export default Content;
