import { useContext, useState } from "react";
import styles from "./styles.module.scss";
import { IoIosClose } from "react-icons/io";
import { deleteItemCart } from "@apis/cartService";
import { toast } from "react-toastify";
import { SideBarContext } from "@contexts/SideBarProvider";
import { AiOutlineLoading3Quarters } from "react-icons/ai";

function ItemProduct({ name, price, image, quantity, productId, userId }) {
  const {
    container,
    boxImage,
    title,
    prices,
    icon,
    overlayLoading,
    iconLoading,
  } = styles;
  const { handleGetListProductCart } = useContext(SideBarContext);

  const [loading, setLoading] = useState(false);

  const data = {
    userId: userId,
    productId: productId,
  };

  const handleDeleteItem = (data) => {
    setLoading(true);
    deleteItemCart(data)
      .then((res) => {
        handleGetListProductCart(userId);
        toast.success(res.data.msg);
        setLoading(false);
      })
      .catch((err) => {
        toast.error(err.response.data.msg);
        setLoading(false);
      });
  };

  return (
    <div className={container}>
      {loading && (
        <div className={overlayLoading}>
          <AiOutlineLoading3Quarters size={20} className={iconLoading} />
        </div>
      )}

      <div className={boxImage}>
        <div className={icon}>
          <IoIosClose size={25} onClick={() => handleDeleteItem(data)} />
        </div>
        <img src={image} alt="img" />
        <div className={title}>
          <div className={title}>{name}</div>
          <div className={prices}>{price}</div>
        </div>
      </div>
    </div>
  );
}

export default ItemProduct;
