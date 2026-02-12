import React, { useContext } from "react";
import { RiDeleteBin6Line } from "react-icons/ri";
import styles from "./styles.module.scss";
import Button from "@components/Button/Button";
import { SideBarContext } from "@contexts/SideBarProvider";
import { addProductToCart } from "@apis/cartService";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { deleteItemCart, deleteCartAll } from "@apis/cartService";
import Cookies from "js-cookie";
import { formatCurrency } from "@/utils/helper"; // Import format tiền

function TableList() {
  const {
    container,
    footerContainer,
    btnDelete,
    coupon,
    tableContainer,
    overlay,
    iconLoading,
  } = styles;
  const { listProduct, handleGetListProductCart, setLoading, loading } =
    useContext(SideBarContext);

  const userId = Cookies.get("userId");

  const handleData = (userId, productId, quantity, size) => {
    setLoading(true);
    const data = {
      userId: userId,
      productId: productId,
      quantity: quantity,
      size: size,
      isMultiple: true,
    };

    addProductToCart(data)
      .then((res) => {
        handleGetListProductCart(userId);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const handleDeleteItem = (productId, userId) => {
    const data = {
      userId: userId,
      productId: productId,
    };
    setLoading(true);
    deleteItemCart(data)
      .then((res) => {
        handleGetListProductCart(userId);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  };
  const handleDeleteAll = (userId) => {
    if (!listProduct || listProduct.length === 0) {
      alert("Không có sản phẩm nào trong giỏ hàng");
    } else {
      deleteCartAll(userId)
        .then((res) => {
          handleGetListProductCart(userId);
          console.log(res);
        })
        .catch((err) => {
          console.log(err);
        });
    }
  };
  return (
    <div className={container}>
      <div className={tableContainer}>
        <table>
          <thead>
            <tr>
              <th colSpan="2">PRODUCT</th>
              <th> </th>
              <th>PRICE</th>
              <th>SKU</th>
              <th>QUANTITY</th>
              <th>SUBTOTAL</th>
            </tr>
          </thead>
          <tbody>
            {listProduct.map((items) => (
              <tr>
                <td>
                  <img
                    src={items.images[0]}
                    alt="image"
                    style={{ width: "70px" }}
                  />
                </td>
                <td>
                  <div>
                    <p>{items.name}</p>
                    <div>Size: {items.size}</div>
                  </div>
                </td>
                <td>
                  <RiDeleteBin6Line
                    style={{ cursor: "pointer" }}
                    size={20}
                    onClick={() =>
                      handleDeleteItem(items.productId, items.userId)
                    }
                  />
                </td>

                {/* Format giá đơn vị */}
                <td>{formatCurrency(items.price)}</td>

                <td>{items.sku}</td>
                <td>
                  <select
                    style={{ cursor: "pointer" }}
                    value={items.quantity}
                    onChange={(e) => {
                      handleData(
                        items.userId,
                        items.productId,
                        e.target.value,
                        items.size
                      );
                    }}
                  >
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                    <option value="6">6</option>
                    <option value="7">7</option>
                  </select>
                </td>

                {/* Format thành tiền */}
                <td>{formatCurrency(items.total)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan="7">
                <div className={footerContainer}>
                  <div className={coupon}>
                    <input type="text" placeholder="Coupon code" />
                    <Button content={"OK"} isPrimary={false}></Button>
                  </div>
                  <div className={btnDelete}>
                    <Button
                      content={
                        <>
                          <RiDeleteBin6Line /> Delete all
                        </>
                      }
                      onClick={() => {
                        handleDeleteAll(userId);
                      }}
                      isPrimary={false}
                    />
                  </div>
                </div>
              </td>
            </tr>
          </tfoot>
        </table>
        {loading && (
          <div className={overlay}>
            <AiOutlineLoading3Quarters size={30} className={iconLoading} />
          </div>
        )}
      </div>
    </div>
  );
}

export default TableList;
