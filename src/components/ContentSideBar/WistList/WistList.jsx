import React, { useContext, useEffect, useState } from "react";
import HeaderSideBar from "../components/HeaderSideBar/HeaderSideBar";
import { AiOutlineLoading3Quarters, AiOutlineHeart } from "react-icons/ai";
import Button from "../../Button/Button";
import styles from "./styles.module.scss";
import { SideBarContext } from "@/contexts/SideBarProvider";
import { ToastContext } from "@/contexts/ToastProvider";
import { getProductsWishlist } from "@/apis/productService";
import { addProductToCart } from "@/apis/cartService";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

function WistList() {
  const {
    container,
    btnContainer,
    list,
    overlayLoading,
    iconLoading,
    listContainer,
    noProduct,
    itemWishlist,
    info,
    imgBox,
    removeBtn,
  } = styles;

  const {
    setIsOpen,
    handleGetListProductCart,
    setType,
    isOpen,
    handleGetWishlistCount,
  } = useContext(SideBarContext); // Thêm isOpen từ context
  const { toast } = useContext(ToastContext);
  const navigate = useNavigate();

  // Khởi tạo là mảng rỗng để tránh lỗi ngay từ đầu
  const [wishlistProducts, setWishlistProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const userId = Cookies.get("userId");

  // 1. Lấy danh sách sản phẩm khi mở Sidebar
  useEffect(() => {
    const fetchWishlist = async () => {
      // --- SỬA ĐỔI QUAN TRỌNG ---
      // Nếu sidebar đang đóng thì không cần gọi API
      if (!isOpen) return;

      const wishlistIds = JSON.parse(localStorage.getItem("wishlist")) || [];

      if (wishlistIds.length === 0) {
        setWishlistProducts([]);
        return;
      }

      setIsLoading(true);
      try {
        const res = await getProductsWishlist(wishlistIds.join(","));

        // --- XỬ LÝ AN TOÀN DỮ LIỆU TRẢ VỀ ---
        const data = res.data || res || [];

        if (Array.isArray(data)) {
          setWishlistProducts(data);
        } else if (data.contents && Array.isArray(data.contents)) {
          setWishlistProducts(data.contents);
        } else {
          setWishlistProducts([]); // Fallback về mảng rỗng nếu format lạ
        }
      } catch (error) {
        console.error("Lỗi lấy wishlist:", error);
        toast.error("Failed to load wishlist");
        setWishlistProducts([]); // Đảm bảo không bị undefined khi lỗi
      } finally {
        setIsLoading(false);
      }
    };

    fetchWishlist();

    // --- SỬA ĐỔI QUAN TRỌNG: Thêm [isOpen] vào dependency ---
    // Mỗi khi isOpen thay đổi (mở/đóng sidebar), code bên trong sẽ chạy lại
  }, [isOpen]);

  // 2. Hàm xóa 1 item khỏi wishlist
  const handleRemoveItem = (productId) => {
    // Sử dụng Optional Chaining (?.) để an toàn
    const newProducts =
      wishlistProducts?.filter((p) => p._id !== productId) || [];
    setWishlistProducts(newProducts);

    // Cập nhật LocalStorage
    let currentIds = JSON.parse(localStorage.getItem("wishlist")) || [];
    currentIds = currentIds.filter((id) => id !== productId);
    localStorage.setItem("wishlist", JSON.stringify(currentIds));
    handleGetWishlistCount();
  };

  // 3. Hàm Add All To Cart
  const handleAddAllToCart = async () => {
    if (!userId) {
      setIsOpen(false);
      setType("login");
      setTimeout(() => setIsOpen(true), 200);
      toast.warning("Please login to add to cart");
      return;
    }

    if (!wishlistProducts || wishlistProducts.length === 0) return;

    setIsLoading(true);
    try {
      const promises = wishlistProducts.map((product) => {
        return addProductToCart({
          userId: userId,
          productId: product._id,
          quantity: 1,
          size:
            product.size && product.size.length > 0
              ? product.size[0].name
              : "M", // Fallback size nếu lỗi
        });
      });

      await Promise.all(promises);

      toast.success("All items added to cart!");
      handleGetListProductCart(userId);
      setType("cart");
    } catch (error) {
      console.error(error);
      toast.error("Some items failed to add to cart");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={container}>
      <div className={list}>
        <div className={listContainer}>
          {isLoading && (
            <div className={overlayLoading}>
              <AiOutlineLoading3Quarters size={20} className={iconLoading} />
            </div>
          )}

          <HeaderSideBar
            icon={<AiOutlineHeart size={25} />}
            title={"Wishlist"}
          />

          {/* --- KIỂM TRA AN TOÀN KHI RENDER --- */}
          {!wishlistProducts || wishlistProducts.length === 0 ? (
            <div className={noProduct}>
              <p>No products in wishlist</p>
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
            wishlistProducts.map((item) => (
              <div
                key={item._id}
                className={itemWishlist}
                onClick={() => {
                  navigate(`/ProductDetail/${item._id}`);
                  setIsOpen(false);
                }}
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
                  <p>${item.price}</p>
                  <div
                    className={removeBtn}
                    onClick={(e) => {
                      handleRemoveItem(item._id, e.stopPropagation());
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

      {/* --- KIỂM TRA AN TOÀN CHO FOOTER --- */}
      {wishlistProducts?.length > 0 && (
        <div className={btnContainer}>
          <Button onClick={handleAddAllToCart} content={"Add All to Cart"} />
          <Button
            content={"View Cart"}
            isPrimary={false}
            onClick={() => setType("cart")}
          />
        </div>
      )}
    </div>
  );
}

export default WistList;
