// components/Search/ItemSearch/ItemSearch.jsx

import React, { useContext } from "react"; // 1. Thêm useContext
import styles from "./styles.module.scss";
import { useNavigate } from "react-router-dom"; // 2. Thêm useNavigate
import { SearchBarContext } from "../../../contexts/SearchBarProvider"; // 3. Thêm Context

// 4. Thêm prop 'productId'
function ItemSearch({ image, name, price, productId }) {
  const { itemsearch, productinfo } = styles;
  const navigate = useNavigate(); // 5. Khởi tạo hook
  const { setIsOpenSearch } = useContext(SearchBarContext); // 6. Lấy hàm đóng modal

  const handleClick = () => {
    // 7. Chỉ điều hướng nếu có productId
    if (productId) {
      navigate(`/ProductDetail/${productId}`);
      setIsOpenSearch(false); // Đóng modal khi bấm vào
    }
    // Nếu không có productId (như Popular Categories), thì không làm gì cả
  };

  return (
    // 8. Thêm onClick vào div ngoài cùng
    <div className={itemsearch} onClick={handleClick}>
      <div className={productinfo}>
        <img src={image} alt={name} />
        <h2>{name}</h2>
        {/* Đảm bảo giá tiền được format (nếu cần) */}
        <p>${typeof price === "number" ? price.toFixed(2) : price}</p>
      </div>
    </div>
  );
}

export default ItemSearch;
