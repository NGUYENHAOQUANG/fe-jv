import { React, useContext, useEffect, useState } from "react";
import BoxIcon from "./BoxIcon/BoxIcon";
import { dataBoxIcon, dataMenu } from "./constant";
import styles from "./styles.module.scss";
import Menu from "./Menu/Menu";
import Logo from "@icons/images/Logo-retina.webp";
import { TfiReload } from "react-icons/tfi";
import { CiHeart } from "react-icons/ci";
import { PiShoppingCartThin } from "react-icons/pi";
import { MdOutlineManageAccounts, MdAdminPanelSettings } from "react-icons/md";
import { RxHamburgerMenu } from "react-icons/rx";
import { IoCloseOutline } from "react-icons/io5";
import classnames from "classnames";
import useScrollHanding from "../../hooks/useScrollHanding";
import { SideBarContext } from "../../contexts/SideBarProvider";
import { SearchBarContext } from "../../contexts/SearchBarProvider";
import { StoreContext } from "../../contexts/StoreProvider";
import { useNavigate } from "react-router-dom";

import {
  IoHomeOutline,
  IoStorefrontOutline,
  IoInformationCircleOutline,
  IoCallOutline,
  IoSearchOutline,
  IoPersonOutline,
  IoSettingsOutline,
  IoReceiptOutline,
  IoLogOutOutline,
  IoCartOutline,
} from "react-icons/io5";

export default function Header() {
  const {
    containerBoxIcon,
    containerMenu,
    containerHeader,
    containerBox,
    container,
    fixedHeader,
    topHeader,
    icon,
    boxCart,
    quantity,
    hamburgerBtn,
    mobileSidebar,
    mobileSidebarOpen,
    mobileOverlay,
    mobileHeader,
    mobileMenuContainer,
    mobileMenuItem,
    mobileSocials,
    closeBtn,
    mobileIconWrapper,
    logoContainer,
    mobileHeaderIcons,
    mobileUserSection,
    mobileUserName,
    mobileSubLink,
  } = styles;

  const { setIsOpen, setType, listProduct, wishlistCount } =
    useContext(SideBarContext);
  const { setIsOpenSearch } = useContext(SearchBarContext);
  const { userInfo, handleLogout } = useContext(StoreContext);
  const navigate = useNavigate();
  const { scrollPosition } = useScrollHanding();
  const [fixedPosition, setFixedPosition] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isAdmin =
    userInfo?.role === "admin" || userInfo?.role === "super_admin";

  const handleTurnSideBar = (type) => {
    setIsOpen(true);
    setType(type);
  };

  useEffect(() => {
    if (scrollPosition >= 80) {
      setFixedPosition(true);
    } else {
      setFixedPosition(false);
    }
  }, [scrollPosition]);

  const getMenuIcon = (content) => {
    switch (content) {
      case "Home":
        return <IoHomeOutline size={20} />;
      case "Our Shop":
        return <IoStorefrontOutline size={20} />;
      case "About Us":
        return <IoInformationCircleOutline size={22} />;
      case "Contacts":
        return <IoCallOutline size={20} />;
      case "Search":
        return <IoSearchOutline size={20} />;
      case "Sign In":
        return <IoPersonOutline size={20} />;
      default:
        return <IoStorefrontOutline size={20} />;
    }
  };

  return (
    <div
      className={classnames(container, topHeader, {
        [fixedHeader]: fixedPosition,
      })}
    >
      <div className={containerHeader}>
        <div className={hamburgerBtn} onClick={() => setIsMobileMenuOpen(true)}>
          <RxHamburgerMenu size={24} />
        </div>

        <div className={logoContainer}>
          <img
            src={Logo}
            alt="logo"
            style={{
              width: "153px",
              height: "53px",
              cursor: "pointer",
              objectFit: "contain",
            }}
            onClick={() => navigate("/")}
          />
        </div>

        {/* DESKTOP MENU */}
        <div className={containerBox}>
          <div className={containerBoxIcon}>
            {dataBoxIcon.map((items, index) => (
              <div className={icon} key={index}>
                <BoxIcon type={items.type} href={items.href} />
              </div>
            ))}
          </div>
          <div className={containerMenu}>
            {dataMenu.slice(0, 3).map((items, index) => (
              <Menu key={index} content={items.content} href={items.href} />
            ))}
          </div>
        </div>

        <div className={containerBox}>
          <div className={containerMenu}>
            {dataMenu.slice(3, dataMenu.length).map((items, index) => (
              <Menu
                key={index}
                content={items.content}
                href={items.href}
                {...(index === 2 ? { setIsOpen } : {})}
                {...(index === 1 ? { setIsOpenSearch } : {})}
              />
            ))}
          </div>

          <div className={containerBoxIcon}>
            <div className={icon}>
              <TfiReload
                onClick={() => handleTurnSideBar("compare")}
                size={20}
              />
            </div>
            <div className={`${icon} ${boxCart}`}>
              <CiHeart
                onClick={() => handleTurnSideBar("wishlist")}
                size={28}
              />
              <div className={quantity}>{wishlistCount}</div>
            </div>
            {isAdmin ? (
              <div
                className={icon}
                onClick={() => navigate("/admin/dashboard")}
                style={{ marginLeft: "5px" }}
              >
                <MdOutlineManageAccounts size={30} />
              </div>
            ) : (
              <div className={`${icon} ${boxCart}`}>
                <PiShoppingCartThin
                  onClick={() => handleTurnSideBar("cart")}
                  size={28}
                />
                <div className={quantity}>{listProduct.length}</div>
              </div>
            )}
          </div>
        </div>

        {/* MOBILE HEADER ICONS */}
        <div className={mobileHeaderIcons}>
          {isAdmin ? (
            <div className={icon} onClick={() => navigate("/admin/dashboard")}>
              <MdOutlineManageAccounts size={28} />
            </div>
          ) : (
            <>
              <div
                className={`${icon} ${boxCart}`}
                style={{ marginRight: "15px" }}
              >
                <CiHeart
                  onClick={() => handleTurnSideBar("wishlist")}
                  size={26}
                />
                <div className={quantity}>{wishlistCount}</div>
              </div>
              <div className={`${icon} ${boxCart}`}>
                <PiShoppingCartThin
                  onClick={() => handleTurnSideBar("cart")}
                  size={26}
                />
                <div className={quantity}>{listProduct.length}</div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* MOBILE SIDEBAR */}
      <div
        className={`${mobileOverlay} ${isMobileMenuOpen ? styles.active : ""}`}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      <div
        className={`${mobileSidebar} ${
          isMobileMenuOpen ? mobileSidebarOpen : ""
        }`}
      >
        <div className={mobileHeader}>
          <img
            src={Logo}
            alt="Logo"
            onClick={() => {
              navigate("/");
              setIsMobileMenuOpen(false);
            }}
          />
          <div className={closeBtn} onClick={() => setIsMobileMenuOpen(false)}>
            <IoCloseOutline size={30} />
          </div>
        </div>

        <div className={mobileMenuContainer}>
          {dataMenu.map((item, index) => {
            // LOGIC CHO USER ĐÃ ĐĂNG NHẬP
            if (item.content === "Sign In" && userInfo) {
              return (
                <div key={index} className={mobileUserSection}>
                  <div className={mobileUserName}>
                    Xin chào, {userInfo.username}
                  </div>
                  <div
                    className={mobileMenuItem}
                    onClick={() => {
                      navigate("/Profile");
                      setIsMobileMenuOpen(false);
                    }}
                  >
                    <div className={mobileIconWrapper}>
                      <IoSettingsOutline size={20} />
                    </div>
                    <div className={mobileSubLink}>Thông tin cá nhân</div>
                  </div>
                  <div
                    className={mobileMenuItem}
                    onClick={() => {
                      navigate("/OrderDetail");
                      setIsMobileMenuOpen(false);
                    }}
                  >
                    <div className={mobileIconWrapper}>
                      <IoReceiptOutline size={20} />
                    </div>
                    <div className={mobileSubLink}>Đơn hàng của tôi</div>
                  </div>
                  {isAdmin && (
                    <div
                      className={mobileMenuItem}
                      onClick={() => {
                        navigate("/admin/dashboard");
                        setIsMobileMenuOpen(false);
                      }}
                    >
                      <div className={mobileIconWrapper}>
                        <MdAdminPanelSettings size={20} />
                      </div>
                      <div className={mobileSubLink}>Trang quản trị</div>
                    </div>
                  )}
                  <div
                    className={mobileMenuItem}
                    onClick={() => {
                      handleLogout();
                      setIsMobileMenuOpen(false);
                    }}
                  >
                    <div
                      className={mobileIconWrapper}
                      style={{ color: "#e74c3c" }}
                    >
                      <IoLogOutOutline size={20} />
                    </div>
                    <div className={mobileSubLink} style={{ color: "#e74c3c" }}>
                      Đăng xuất
                    </div>
                  </div>
                </div>
              );
            }

            // LOGIC CHO MENU BÌNH THƯỜNG & KHÁCH VÃNG LAI
            return (
              <div
                key={index}
                className={mobileMenuItem}
                // --- SỬA Ở ĐÂY: Thêm sự kiện onClick để đóng menu ---
                onClick={() => {
                  if (item.content === "Sign In") {
                    setIsOpen(true); // Mở popup đăng nhập
                    setType("login");
                  }
                  if (item.content === "Search") {
                    setIsOpenSearch(true); // Mở search
                  }
                  // Đóng menu mobile sau khi click bất kỳ mục nào
                  setIsMobileMenuOpen(false);
                }}
              >
                <div className={mobileIconWrapper}>
                  {getMenuIcon(item.content)}
                </div>
                {/* Menu component chỉ để hiển thị text và link điều hướng mặc định */}
                <Menu
                  content={item.content}
                  href={item.href}
                  // Truyền prop rỗng để tránh xung đột logic click bên trong Menu component
                  {...{ setIsOpen: null, setIsOpenSearch: null }}
                />
              </div>
            );
          })}
        </div>

        <div className={mobileSocials}>
          {dataBoxIcon.map((items, index) => (
            <div className={icon} key={index} style={{ marginRight: "15px" }}>
              <BoxIcon type={items.type} href={items.href} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
