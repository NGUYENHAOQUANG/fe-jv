import { useRef, useState, useContext, useEffect } from "react";
import styles from "./styles.module.scss";
import Button from "@components/Button/Button";
import { CiHeart } from "react-icons/ci";
import { TfiReload } from "react-icons/tfi";
import { data, dataAccordion } from "./data";
import Quantity from "./Quantity/Quantity";
import classNames from "classnames";
import Accordion from "@components/Accordion/Accordion";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { StoreContext } from "../../../../contexts/StoreProvider";
import { useParams, useNavigate } from "react-router-dom";
import { ToastContext } from "../../../../contexts/ToastProvider";
import { SideBarContext } from "../../../../contexts/SideBarProvider";
import { addProductToCart } from "../../../../apis/cartService";
import { LuLoaderCircle } from "react-icons/lu";
import { formatCurrency } from "@/utils/helper";

function InfoProduct({ information, loading }) {
  const {
    container,
    title,
    price,
    description,
    size,
    sizeBox,
    sizeItem,
    iconBtn,
    methodPaymentContainer,
    imgPaymentContainer,
    titlePayment,
    subTitlePayment,
    or,
    actives,
    loadicon,
    actionsWrapper, // Thêm actionsWrapper từ styles
  } = styles;

  const { userId } = useContext(StoreContext);
  const { setIsOpen, setType, handleGetListProductCart } =
    useContext(SideBarContext);
  const [chooseSize, setChooseSize] = useState("");
  const [isSelected, setIsSelected] = useState(1);
  const { toast } = useContext(ToastContext);
  const [loadingAdd, setLoadingAdd] = useState(false);
  const [isBuyNow, setIsBuyNow] = useState(false);

  const quantity = useRef(1);
  const prams = useParams();
  const navigate = useNavigate();

  const handleSelect = (id) => setIsSelected(id);
  const handleChooseSize = (size) => setChooseSize(size);
  const handleQuantity = (value) => (quantity.current = value);
  const handleClear = () => setChooseSize("");

  useEffect(() => {
    handleClear();
  }, [prams.id]);

  const handleAddToCart = () => {
    if (!userId) {
      setType("login");
      setIsOpen(true);
      toast.warning("Please login to add to cart");
      return;
    }
    if (!chooseSize) {
      toast.warning("Please choose size");
      return;
    }
    setIsBuyNow(false);
    const data = {
      userId: userId,
      productId: prams.id,
      quantity: quantity.current,
      size: chooseSize,
      isMultiple: false,
    };
    setLoadingAdd(true);
    addProductToCart(data)
      .then((res) => {
        toast.success(res.data.msg);
        setType("cart");
        setIsOpen(true);
        handleGetListProductCart(userId);
        setLoadingAdd(false);
        handleClear();
      })
      .catch((err) => {
        console.log(err);
        toast.error("Failed to add to cart");
        setLoadingAdd(false);
      });
  };

  const handleBuyNow = () => {
    if (!userId) {
      setType("login");
      setIsOpen(true);
      toast.warning("Please login to buy now");
      return;
    }
    if (!chooseSize) {
      toast.warning("Please choose size");
      return;
    }
    setIsBuyNow(true);
    const data = {
      userId: userId,
      productId: prams.id,
      quantity: quantity.current,
      size: chooseSize,
      isMultiple: false,
    };

    setLoadingAdd(true);
    addProductToCart(data)
      .then((res) => {
        toast.success(res.data.msg);
        handleGetListProductCart(userId);
        setLoadingAdd(false);
        handleClear();
        navigate("/cart");
      })
      .catch((err) => {
        console.log(err);
        toast.error("Failed to buy now");
        setLoadingAdd(false);
      });
  };

  return (
    // BỎ style={{ width: "50%" }} inline ở đây để CSS xử lý responsive
    <div className={container}>
      <p className={title}>
        {loading ? <Skeleton width={200} /> : information.name}
      </p>
      <p className={price}>
        {loading ? (
          <Skeleton width={100} />
        ) : (
          `${formatCurrency(information.price)}`
        )}
      </p>
      <p className={description}>
        {loading ? <Skeleton count={3} /> : information.description}
      </p>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          width: "100%",
          marginTop: "30px",
        }}
      >
        <div className={size}>
          {loading ? <Skeleton width={80} /> : `Size: ${chooseSize}`}
        </div>
        <div className={sizeBox}>
          {loading
            ? Array(4)
                .fill(0)
                .map((_, index) => (
                  <Skeleton
                    key={index}
                    width={30}
                    height={29}
                    style={{ marginRight: "10px" }}
                  />
                ))
            : information.size?.map((item, index) => (
                <div
                  onClick={() => handleChooseSize(item.name)}
                  className={classNames(sizeItem, {
                    [actives]: chooseSize === item.name,
                  })}
                  key={index}
                >
                  {item.name}
                </div>
              ))}
        </div>

        {/* THÊM CLASS actionsWrapper ĐỂ RESPONSIVE NÚT BẤM */}
        <div className={actionsWrapper}>
          {loading ? (
            <Skeleton width={100} height={40} />
          ) : (
            <Quantity setQuantity={handleQuantity} />
          )}
          {loading ? (
            <Skeleton width="100%" height={40} />
          ) : (
            <Button
              onClick={handleAddToCart}
              style={{ width: "100%" }}
              content={
                loadingAdd && !isBuyNow ? (
                  <LuLoaderCircle className={loadicon} />
                ) : (
                  "Add to cart"
                )
              }
            />
          )}
        </div>

        <div className={or}>
          <div style={{ backgroundColor: "white", padding: "5px 10px" }}>
            {loading ? <Skeleton width={20} /> : "OR"}
          </div>
        </div>

        {loading ? (
          <Skeleton width="100%" height={40} />
        ) : (
          <Button
            onClick={handleBuyNow}
            style={{ width: "100%" }}
            content={
              loadingAdd && isBuyNow ? (
                <LuLoaderCircle className={loadicon} />
              ) : (
                "Buy Now"
              )
            }
          />
        )}
      </div>

      <div
        style={{
          display: "flex",
          gap: "10px",
          justifyContent: "center",
          alignItems: "center",
          marginTop: "20px",
        }}
      >
        {loading ? (
          <>
            <Skeleton circle width={43} height={43} />
            <Skeleton circle width={43} height={43} />
          </>
        ) : (
          <>
            <div className={iconBtn}>
              <CiHeart size={35} />
            </div>
            <div className={iconBtn}>
              <TfiReload size={27} />
            </div>
          </>
        )}
      </div>

      <div style={{ width: "100%", gap: "10px", marginTop: "20px" }}>
        {loading ? (
          <>
            <Skeleton height={30} />
            <Skeleton height={30} />
          </>
        ) : (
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
        )}
      </div>

      {/* Brand Info & Accordion giữ nguyên */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {loading ? (
          <>
            <Skeleton height={20} width={150} />
            <Skeleton height={20} width={100} />
            <Skeleton height={20} width={120} />
          </>
        ) : (
          <>
            <div style={{ fontSize: "16px", color: "#888888" }}>
              <span style={{ color: "black" }}>Brand:</span> Brand
            </div>
            <div style={{ fontSize: "16px", color: "#888888" }}>
              <span style={{ color: "black" }}>SKU:</span> 12345
            </div>
            <div style={{ fontSize: "16px", color: "#888888" }}>
              <span style={{ color: "black" }}>Category:</span> Men
            </div>
          </>
        )}
      </div>

      {!loading &&
        dataAccordion.map((item) => (
          <Accordion
            key={item.id}
            id={item.id}
            head={item.title}
            content={item.content}
            handleSelect={handleSelect}
            isSelected={isSelected}
          />
        ))}
    </div>
  );
}

export default InfoProduct;
