import styles from "../styles.module.scss";
import { useState, useContext } from "react";
import { SideBarContext } from "../../../contexts/SideBarProvider";
import { StoreContext } from "../../../contexts/StoreProvider";
import { useNavigate } from "react-router-dom";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import {
  IoLogOutOutline,
  IoSettingsOutline,
  IoReceiptOutline,
  IoCartOutline, // Thêm icon giỏ hàng
} from "react-icons/io5";
import { MdAdminPanelSettings } from "react-icons/md";

export default function Menu({ content, setIsOpen, setIsOpenSearch }) {
  const { menu, subMenu, iconLoading } = styles;
  const { setType, setIsOpen: setIsOpenSidebar } = useContext(SideBarContext); // Đổi tên setIsOpen của context để tránh trùng
  const { userInfo, handleLogout, loading } = useContext(StoreContext);
  const [isShowSubMenu, setIsShowSubMenu] = useState(false);

  const navigate = useNavigate();

  const isAdmin =
    userInfo?.role === "admin" || userInfo?.role === "super_admin";

  const handleClick = () => {
    if (setIsOpen && !userInfo) {
      setIsOpen(true);
      setType("login");
    }
    if (setIsOpenSearch) setIsOpenSearch(true);
    if (content === "Our Shop") navigate("/Shop");
    if (content === "About Us") navigate("/AboutUs");
    if (content === "Contacts") navigate("/Contact");
    if (content === "Home") navigate("/");
  };

  const handleText = (content) => {
    if (content === "Sign In" && userInfo) {
      const displayName =
        userInfo.username.length > 10
          ? `${userInfo.username.substring(0, 10)}...`
          : userInfo.username;
      return `${displayName}`;
    } else {
      return content;
    }
  };

  const handleHover = () => {
    if (content === "Sign In" && userInfo) {
      setIsShowSubMenu(true);
    }
  };

  return (
    <div
      onMouseEnter={handleHover}
      onClick={handleClick}
      className={menu}
      style={{ position: "relative" }}
    >
      {loading && content === "Sign In" ? (
        <AiOutlineLoading3Quarters className={iconLoading} />
      ) : (
        handleText(content)
      )}

      {isShowSubMenu && (
        <div className={subMenu}>
          {/* Mục Settings */}
          <div
            className={styles.subMenuItem}
            onClick={(e) => {
              e.stopPropagation();
              navigate("/Profile");
            }}
          >
            <IoSettingsOutline /> <span>thông tin cá nhân</span>
          </div>

          <div
            className={styles.subMenuItem}
            onClick={(e) => {
              e.stopPropagation();
              navigate("/OrderDetail");
            }}
          >
            <IoReceiptOutline /> <span>Đơn hàng của tôi</span>
          </div>

          {isAdmin && (
            <div
              className={styles.subMenuItem}
              onClick={(e) => {
                e.stopPropagation();
                // Mở Sidebar giỏ hàng
                setIsOpenSidebar(true);
                setType("cart");
              }}
            >
              <IoCartOutline /> <span>Giỏ hàng cá nhân</span>
            </div>
          )}

          {/* Mục Dashboard (Chỉ hiện cho Admin) */}
          {isAdmin && (
            <div
              className={styles.subMenuItem}
              onClick={(e) => {
                e.stopPropagation();
                navigate("/admin/dashboard");
              }}
            >
              <MdAdminPanelSettings /> <span>Trang quản trị</span>
            </div>
          )}

          {/* Mục Logout */}
          <div
            className={styles.subMenuItem}
            onClick={(e) => {
              e.stopPropagation();
              handleLogout();
            }}
            style={{ color: "#e74c3c" }}
          >
            <IoLogOutOutline /> <span>Đăng xuất</span>
          </div>
        </div>
      )}
    </div>
  );
}
