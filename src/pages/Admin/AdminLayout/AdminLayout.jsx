import React, { useContext, useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { StoreContext } from "@/contexts/StoreProvider";
import styles from "./styles.module.scss";
import {
  FaChartPie,
  FaBox,
  FaShoppingBag,
  FaUsers,
  FaUserShield,
  FaSignOutAlt,
  FaIndent,
  FaOutdent,
  FaTags,
} from "react-icons/fa";
import classNames from "classnames";
// Import Logo từ assets
import Logo from "@icons/images/Logo-retina.webp";

const AdminLayout = () => {
  const { userInfo, handleLogout } = useContext(StoreContext);
  const navigate = useNavigate();
  const location = useLocation();

  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Danh sách menu cơ bản
  const menuItems = [
    { name: "Dashboard", icon: <FaChartPie />, path: "/admin/dashboard" },
    { name: "Categories", icon: <FaTags />, path: "/admin/categories" },
    { name: "Products", icon: <FaBox />, path: "/admin/products" },
    { name: "Orders", icon: <FaShoppingBag />, path: "/admin/orders" },
    { name: "Customers", icon: <FaUsers />, path: "/admin/users" },
  ];

  // --- LOGIC PHÂN QUYỀN MỚI ---
  // Chỉ thêm menu "Admin Manager" nếu là Super Admin
  // Admin thường sẽ KHÔNG thấy mục này
  if (userInfo?.role === "super_admin") {
    menuItems.push({
      name: "Admin Manager",
      icon: <FaUserShield />,
      path: "/admin/managers",
    });
  }
  const handleClickLogo = () => {
    navigate("/");
  };
  return (
    <div className={styles.adminContainer}>
      {/* SIDEBAR */}
      <aside
        className={classNames(styles.sidebar, {
          [styles.collapsed]: !isSidebarOpen,
        })}
      >
        <div className={styles.logoContainer} onClick={handleClickLogo}>
          <img src={Logo} alt="Logo" className={styles.logoImage} />
        </div>

        <nav className={styles.nav}>
          {menuItems.map((item) => (
            <div
              key={item.name}
              className={classNames(styles.navItem, {
                [styles.active]: location.pathname === item.path,
              })}
              onClick={() => navigate(item.path)}
              title={!isSidebarOpen ? item.name : ""}
            >
              {item.icon}
              <span
                className={classNames({ [styles.hiddenText]: !isSidebarOpen })}
              >
                {item.name}
              </span>
            </div>
          ))}

          <div className={styles.navItem} onClick={handleLogout}>
            <FaSignOutAlt />
            <span
              className={classNames({ [styles.hiddenText]: !isSidebarOpen })}
            >
              Logout
            </span>
          </div>
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className={styles.content}>
        <header className={styles.header}>
          <div className={styles.leftHeader}>
            <button
              className={styles.toggleBtn}
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            >
              {isSidebarOpen ? <FaIndent size={20} /> : <FaOutdent size={20} />}
            </button>

            <h2>
              {menuItems.find((i) => i.path === location.pathname)?.name ||
                "Admin"}
            </h2>
          </div>

          <div className={styles.adminInfo}>
            <div className={styles.avatarCircle}>
              {userInfo?.username?.charAt(0).toUpperCase()}
            </div>
            <div className={styles.infoText}>
              <span className={styles.name}>{userInfo?.username}</span>
              <span className={styles.role}>
                {userInfo?.role === "super_admin" ? "Super Admin" : "Admin"}
              </span>
            </div>
          </div>
        </header>

        <div className={styles.pageContent}>
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
