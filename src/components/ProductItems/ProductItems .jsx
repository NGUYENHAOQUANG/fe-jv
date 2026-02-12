import { useContext, useState, useEffect } from "react";
import styles from "./styles.module.scss";
import dataIcon from "./dataIcon";
import Button from "../Button/Button";
import { OurShopContext } from "@contexts/OurShopProvider";
import classNames from "classnames";
import Cookies from "js-cookie";
import { SideBarContext } from "@contexts/SideBarProvider";
import { ToastContext } from "@contexts/ToastProvider";
import { addProductToCart } from "@/apis/cartService";
import { useNavigate } from "react-router-dom";
import Loading from "../Loading/Loading";
import { AiFillHeart } from "react-icons/ai";
import { formatCurrency } from "@/utils/helper"; // Import formatCurrency

export const ProductItems = ({
  src,
  prevSrc,
  name,
  prices,
  details,
  isOurShop = false,
}) => {
  const {
    boxImage,
    showImageHover,
    showFunctionHover,
    showFunctionHoverItems,
    title,
    price,
    boxSize,
    size,
    boxBtn,
    layoutList,
    content,
    actives,
    clear,
  } = styles;

  const navigate = useNavigate();
  const { isShowGrid } = useContext(OurShopContext);
  const { toast } = useContext(ToastContext);
  const [sizeChoose, setSizeChoose] = useState("");
  const {
    setType,
    setIsOpen,
    handleGetListProductCart,
    setDetailsProduct,
    handleGetWishlistCount,
    wishlistCount,
  } = useContext(SideBarContext);

  const [isLoading, setIsLoading] = useState(false);
  const [isWishlist, setIsWishlist] = useState(false);
  const userId = Cookies.get("userId");

  useEffect(() => {
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    if (details && wishlist.includes(details._id)) {
      setIsWishlist(true);
    } else {
      setIsWishlist(false);
    }
  }, [details, wishlistCount]);

  const handleClickSize = (size) => {
    setSizeChoose(size);
  };

  const handleClear = () => {
    setSizeChoose("");
  };

  const handleAddToCart = () => {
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

    const data = {
      userId: userId,
      productId: details._id,
      quantity: 1,
      size: sizeChoose,
    };
    setIsLoading(true);
    addProductToCart(data)
      .then((res) => {
        toast.success(res.data.msg);
        setType("cart");
        setIsOpen(true);
        handleGetListProductCart(userId);
        handleClear();
        setIsLoading(false);
      })
      .catch((err) => {
        console.log(err);
        toast.error("Failed to add to cart");
        setIsLoading(false);
      });
  };

  const handleToggleWishlist = () => {
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    const productId = details._id;
    if (wishlist.includes(productId)) {
      wishlist = wishlist.filter((id) => id !== productId);
      setIsWishlist(false);
      toast.info("Removed from wishlist");
    } else {
      wishlist.push(productId);
      setIsWishlist(true);
      toast.success("Added to wishlist");
    }
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    handleGetWishlistCount();
  };

  const handleBuyNow = () => {
    if (!userId) {
      setType("login");
      setIsOpen(true);
      toast.warning("Please login to buy now");
      return;
    }

    const data = {
      userId: userId,
      productId: details?._id,
      quantity: 1,
      size: details?.size[0].name,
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

  const handleClickFunctionProduct = (key) => {
    switch (key) {
      case "eye":
        setType("detail");
        setIsOpen(true);
        setDetailsProduct(details);
        break;
      case "shopping":
        handleBuyNow();
        break;
      case "heart":
        handleToggleWishlist();
        break;
      default:
        break;
    }
  };

  const handleNavigate = () => {
    navigate(`/ProductDetail/${details._id}`);
  };

  return (
    <div
      style={{ cursor: "pointer" }}
      className={isOurShop ? classNames({ [layoutList]: !isShowGrid }) : ""}
    >
      <div className={boxImage}>
        <img src={src} alt="img" />
        <img
          onClick={handleNavigate}
          loading="lazy"
          src={prevSrc}
          alt="img"
          className={showImageHover}
        />
        <div className={showFunctionHover}>
          {Object.entries(dataIcon).map(([key, items], index) => {
            if (key === "heart" && isWishlist) {
              return (
                <div
                  className={showFunctionHoverItems}
                  key={index}
                  onClick={() => handleClickFunctionProduct(key)}
                >
                  <AiFillHeart
                    style={{ width: "20px", height: "20px", color: "black" }}
                  />
                </div>
              );
            }
            return (
              <div
                className={showFunctionHoverItems}
                key={index}
                onClick={() => handleClickFunctionProduct(key)}
              >
                <img
                  src={items}
                  alt="img"
                  style={{ width: "20px", height: "20px" }}
                />
              </div>
            );
          })}
        </div>
      </div>
      <div className={classNames({ [content]: isOurShop })}>
        {isOurShop && (
          <div style={{ position: "relative" }} className={boxSize}>
            {sizeChoose && isShowGrid && (
              <div className={clear} onClick={handleClear}>
                Clear
              </div>
            )}

            {details.size.map((item, index) => (
              <div
                className={classNames(size, {
                  [actives]: sizeChoose === item.name,
                })}
                key={index}
                onClick={() => handleClickSize(item.name)}
              >
                {item.name}
              </div>
            ))}
          </div>
        )}
        <p onClick={handleNavigate} className={title}>
          {name}
        </p>

        {/* --- FORMAT TIỀN Ở ĐÂY --- */}
        <p className={price}>{formatCurrency(prices)}</p>
        {/* ------------------------- */}

        {isOurShop && (
          <div className={boxBtn}>
            <Button
              content={isLoading ? <Loading /> : "Add to cart"}
              onClick={handleAddToCart}
              style={{ minWidth: "150px" }}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductItems;
