import { useContext, useEffect } from "react";
import HeaderSideBar from "../components/HeaderSideBar/HeaderSideBar";
import { IoCartOutline } from "react-icons/io5";
import Button from "../../Button/Button";
import styles from "./styles.module.scss";
import { SideBarContext } from "@/contexts/SideBarProvider";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { useNavigate } from "react-router-dom";
import { deleteItemCart } from "@/apis/cartService";
import { toast } from "react-toastify";
import Cookies from "js-cookie";
import { formatCurrency } from "@/utils/helper"; // Import formatCurrency

function Cart() {
  const {
    container,
    btnContainer,
    totalContainer,
    list,
    overlayLoading,
    iconLoading,
    listContainer,
    noProduct,
    itemCart,
    imgBox,
    info,
    removeBtn,
  } = styles;

  const {
    listProduct,
    setLoading,
    loading,
    setIsOpen,
    handleGetListProductCart,
    isOpen,
  } = useContext(SideBarContext);
  const navigate = useNavigate();
  const userId = Cookies.get("userId");

  useEffect(() => {
    if (isOpen && userId) {
      handleGetListProductCart(userId);
    }
  }, [isOpen]);

  const handleDeleteItem = async (productId) => {
    setLoading(true);
    try {
      const res = await deleteItemCart({
        userId: userId,
        productId: productId,
      });
      toast.success(res.data.msg);
      handleGetListProductCart(userId);
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete item");
    } finally {
      setLoading(false);
    }
  };

  // Tính tổng tiền
  const total = listProduct?.reduce((acc, curr) => acc + curr.total, 0) || 0;

  const handleClickViewDetail = (item) => {
    navigate(`/ProductDetail/${item.productId}`);
    setIsOpen(false);
  };

  return (
    <div className={container}>
      <div className={list}>
        <div className={listContainer}>
          {loading && (
            <div className={overlayLoading}>
              <AiOutlineLoading3Quarters size={20} className={iconLoading} />
            </div>
          )}

          <HeaderSideBar icon={<IoCartOutline size={25} />} title={"Cart"} />

          {!listProduct || listProduct.length === 0 ? (
            <div className={noProduct}>
              <p>No products in cart</p>
              <Button
                onClick={() => {
                  setIsOpen(false);
                  navigate("/Shop");
                }}
                content={"Go to Shop"}
                isPrimary={false}
              />
            </div>
          ) : (
            listProduct.map((item) => (
              <div
                key={item.id || item.productId}
                className={itemCart}
                onClick={() => handleClickViewDetail(item)}
              >
                <div className={imgBox}>
                  <img
                    src={
                      item.images && item.images.length > 0
                        ? item.images[0]
                        : ""
                    }
                    alt={item.name}
                  />
                </div>
                <div className={info}>
                  <h4>{item.name}</h4>
                  <p className={styles.variantInfo}>
                    Size: {item.size} | Qty: {item.quantity}
                  </p>

                  {/* --- FORMAT TIỀN Ở ĐÂY --- */}
                  <p className={styles.price}>{formatCurrency(item.price)}</p>
                  {/* ------------------------- */}

                  <div
                    className={removeBtn}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteItem(item.productId);
                    }}
                  >
                    Remove
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {listProduct?.length > 0 && (
        <div className={btnContainer}>
          <div className={totalContainer}>
            <p>Subtotal:</p>
            {/* --- FORMAT TIỀN Ở ĐÂY --- */}
            <p>{formatCurrency(total)}</p>
            {/* ------------------------- */}
          </div>
          <Button
            onClick={() => {
              setIsOpen(false);
              navigate("/Cart");
            }}
            content={"View Cart"}
          />
          <Button content={"Checkout"} isPrimary={false} />
        </div>
      )}
    </div>
  );
}

export default Cart;
