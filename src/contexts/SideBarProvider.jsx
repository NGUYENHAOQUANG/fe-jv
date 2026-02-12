import { createContext, useEffect, useState } from "react";
import { getCart } from "@/apis/cartService";
import Cookies from "js-cookie";

export const SideBarContext = createContext();

export const SideBarProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [type, setType] = useState(null);
  const [listProduct, setListProduct] = useState([]);
  const [loading, setLoading] = useState(false);
  const [detailsProduct, setDetailsProduct] = useState(null);
  const [wishlistCount, setWishlistCount] = useState(0);

  const handleGetWishlistCount = () => {
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    setWishlistCount(wishlist.length);
  };

  const handleGetListProductCart = (userId) => {
    if (userId) {
      setLoading(true);
      getCart(userId)
        .then((res) => {
          setListProduct(res.data.data);
          setLoading(false);
        })
        .catch((err) => {
          console.log(err);
          setLoading(false);
        });
    }
  };

  useEffect(() => {
    handleGetListProductCart(Cookies.get("userId"));
  }, []);

  useEffect(() => {
    handleGetWishlistCount();
  }, []);

  return (
    <SideBarContext.Provider
      value={{
        isOpen,
        setIsOpen,
        type,
        setType,
        handleGetListProductCart,
        listProduct,
        setListProduct,
        loading,
        setLoading,
        detailsProduct,
        setDetailsProduct,
        wishlistCount,
        handleGetWishlistCount,
      }}
    >
      {children}
    </SideBarContext.Provider>
  );
};
