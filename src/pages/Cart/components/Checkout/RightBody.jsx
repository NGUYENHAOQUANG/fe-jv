import { useContext } from "react";
import styles from "./Styles.module.scss";
import { SideBarContext } from "@/contexts/SideBarProvider";
import Button from "@components/Button/Button";
import { handleTotalPrice, formatCurrency } from "@/utils/helper"; // Import formatCurrency
import data from "./data";
import Loading from "../../../../components/Loading/Loading";

function RightBody({ handleExternalSubmit, setPaymentMethods, isLoading }) {
  const {
    rightBody,
    title,
    items,
    item,
    total,
    subTotal,
    payment,
    btn,
    methodPaymentContainer,
    imgPaymentContainer,
    titlePayment,
    subTitlePayment,
  } = styles;

  const { listProduct } = useContext(SideBarContext);

  return (
    <div className={rightBody}>
      <p className={title}> YOUR ORDER</p>

      <div className={items}>
        {listProduct.map((product) => (
          <div className={item}>
            <img src={product.images[0]} alt="" />

            <div>
              <p>{product.name}</p>
              {/* Format tiền */}
              <p>Price: {formatCurrency(product.price)}</p>
              <p>Size: {product.size}</p>
            </div>
          </div>
        ))}
      </div>

      <div className={subTotal}>
        <p>Subtotal</p>
        {/* Format tiền */}
        <p>{formatCurrency(handleTotalPrice(listProduct))}</p>
      </div>

      <div className={total}>
        <p>TOTAL</p>
        {/* Format tiền */}
        <p>{formatCurrency(handleTotalPrice(listProduct))}</p>
      </div>

      <div className={payment}>
        <input
          type="radio"
          id="qr"
          name="fav_language"
          value="qr"
          style={{ marginRight: "5px" }}
          onClick={() => {
            setPaymentMethods("qr");
          }}
        />
        <label for="qr">QR CODE</label>
      </div>

      <div>
        <input
          type="radio"
          id="cod"
          name="fav_language"
          value="cod"
          style={{ marginRight: "5px" }}
          onClick={() => {
            setPaymentMethods("cod");
          }}
        />
        <label for="cod">Cash on delivery</label>
      </div>

      <div className={btn}>
        <Button
          style={{ width: "100%" }}
          content={isLoading ? <Loading /> : "PLACE ORDER"}
          onClick={() => {
            handleExternalSubmit();
          }}
        />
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

export default RightBody;
