import React, { useRef, useEffect, useState, useContext } from "react";
import styles from "./styles.module.scss";
import SimpleSlider from "@components/Slider/Slider";
import { SideBarContext } from "@contexts/SideBarProvider";
import Button from "../../Button/Button";
import { CiHeart } from "react-icons/ci";
import { TfiReload } from "react-icons/tfi";
import classNames from "classnames";
import { ToastContext } from "@contexts/ToastProvider";
import Cookies from "js-cookie";
import { addProductToCart } from "@apis/cartService";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { useNavigate, useParams } from "react-router-dom";
import { formatCurrency } from "@/utils/helper";
function Detail() {
  const { detailsProduct, setIsOpen, setType, handleGetListProductCart } =
    useContext(SideBarContext);

  const {
    container,
    name,
    price,
    des,
    infoContainer,
    size,
    boxSize,
    boxSizeContainer,
    boxName,
    btn,
    orBox,
    active,
    clear,
  } = styles;

  const { toast } = useContext(ToastContext);

  const [sizeChoose, setSizeChoose] = useState("");
  const [loading, setLoading] = useState(false);
  const quantity = useRef(1);
  const userId = Cookies.get("userId");
  const navigate = useNavigate();
  const prams = useParams();

  // reset loading khi detailsProduct thay đổi
  useEffect(() => {
    if (!detailsProduct) return;
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, [detailsProduct]);

  const handleAddToCart = (userId, productId, quantity, size) => {
    const data = {
      userId,
      productId: productId,
      quantity: quantity,
      size: size,
    };
    if (!userId) {
      setType("login");
      setIsOpen(true);
      toast.warning("Please login to add to cart");
      return;
    }
    if (!sizeChoose) {
      toast.warning("Please choose size to add to cart");
      return;
    }
    addProductToCart(data)
      .then((res) => {
        toast.success(res.data.msg);
        setType("cart");
        setIsOpen(true);
        handleGetListProductCart(userId);
        handleClear();
      })
      .catch((err) => {
        console.log(err);
        toast.error("Failed to add to cart");
      });
  };

  const handleClear = () => {
    setSizeChoose("");
  };

  const handleChooseQuantity = (e) => {
    quantity.current = e.target.value;
  };

  const handleBuyNow = () => {
    if (!userId) {
      setType("login");
      setIsOpen(true);
      toast.warning("Please login to buy now");
      return;
    }
    if (!sizeChoose) {
      setType("login");
      setIsOpen(true);
      toast.warning("Please choose size");
      return;
    }

    const data = {
      userId: userId,
      productId: detailsProduct?._id,
      quantity: quantity.current,
      size: sizeChoose,
      isMultiple: false,
    };

    addProductToCart(data)
      .then((res) => {
        toast.success(res.data.msg);
        handleGetListProductCart(userId);
        handleClear();
        navigate("/cart");
      })
      .catch((err) => {
        console.log(err);
        toast.error("Failed to buy now");
      });
  };
  return (
    <div className={container}>
      {loading ? <Skeleton width="345px" height="412px" /> : <SimpleSlider />}

      <div className={infoContainer}>
        <p className={name}>
          {loading ? (
            <Skeleton width="200px" height="27px" />
          ) : (
            detailsProduct?.name
          )}
        </p>

        <p className={price}>
          {loading ? (
            <Skeleton width="80px" height="23px" />
          ) : (
            `${formatCurrency(detailsProduct?.price)}`
          )}
        </p>

        <p className={des}>
          {loading ? (
            <Skeleton width="310px" height="55px" />
          ) : (
            detailsProduct?.description
          )}
        </p>

        {/* Size */}
        <div className={boxSizeContainer}>
          <p className={size}>
            {loading ? (
              <Skeleton width="80px" />
            ) : (
              <>Size: {sizeChoose || "--"}</>
            )}
          </p>

          <div className={boxSize}>
            <div style={{ display: "flex", gap: 10 }}>
              {loading
                ? [...Array(4)].map((_, i) => (
                    <Skeleton
                      key={i}
                      width="40px"
                      height="30px"
                      style={{ borderRadius: 6 }}
                    />
                  ))
                : detailsProduct?.size?.map((item, index) => (
                    <div
                      className={classNames(boxName, {
                        [active]: item.name === sizeChoose,
                      })}
                      key={index}
                      onClick={() => setSizeChoose(item.name)}
                    >
                      {item.name}
                    </div>
                  ))}
            </div>

            {sizeChoose && !loading && (
              <div className={clear} onClick={() => handleClear()}>
                Clear
              </div>
            )}
          </div>
        </div>
      </div>

      <div className={btn}>
        <div
          style={{
            display: "flex",
            gap: 20,
            alignItems: "center",
            width: "100%",
          }}
        >
          {loading ? (
            <Skeleton width="80px" height="37px" />
          ) : (
            <select
              style={{
                padding: "0 40px 0 14px",
                height: "37px",
                fontSize: "16px",
              }}
              onChange={handleChooseQuantity}
            >
              {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                <option key={num} value={num}>
                  {num}
                </option>
              ))}
            </select>
          )}

          {loading ? (
            <Skeleton width="120px" height="37px" />
          ) : (
            <Button
              content={"Add to cart"}
              onClick={() =>
                handleAddToCart(
                  userId,
                  detailsProduct?._id,
                  quantity.current,
                  sizeChoose
                )
              }
            />
          )}
        </div>

        {loading ? (
          <Skeleton width="310px" height="21px" />
        ) : (
          <div className={orBox}>OR</div>
        )}

        {loading ? (
          <Skeleton width="120px" height="37px" />
        ) : (
          <Button onClick={handleBuyNow} content={"Buy now"} />
        )}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {loading ? (
          <Skeleton width="150px" />
        ) : (
          <div
            style={{
              display: "flex",
              gap: 10,
              alignItems: "center",
              justifyContent: "flex-start",
            }}
          >
            <TfiReload size={20} /> add to compare
          </div>
        )}

        {loading ? (
          <Skeleton width="150px" />
        ) : (
          <div
            style={{
              display: "flex",
              gap: 6,
              alignItems: "center",
              justifyContent: "flex-start",
            }}
          >
            <CiHeart size={25} /> add to wishlist
          </div>
        )}

        <div style={{ color: "#222222", fontSize: "16px" }}>
          {loading ? (
            <Skeleton width="80px" />
          ) : (
            <span style={{ color: "#888888", fontSize: "16px" }}>
              Material: {detailsProduct?.material}
            </span>
          )}
        </div>

        <div style={{ color: "#222222", fontSize: "16px" }}>
          {loading ? (
            <Skeleton width="80px" />
          ) : (
            <span style={{ color: "#888888", fontSize: "16px" }}>
              Estimated delivery: 3 - 7 days
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default Detail;
