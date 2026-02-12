import { lazy } from "react";
import { Navigate } from "react-router-dom";

const routers = [
  // ==============================
  // PUBLIC ROUTES (Giao diện User)
  // ==============================
  {
    path: "/",
    component: lazy(() => import("@components/HomePage/HomePage")),
  },
  {
    path: "/Shop",
    component: lazy(() => import("@pages/OurShop/OurShop")),
  },
  {
    path: "/Cart",
    component: lazy(() => import("@pages/Cart/Cart")),
  },
  {
    path: "/ProductDetail/:id", // :id là tham số động
    component: lazy(() => import("@pages/DetailProduct/DetailProduct")),
  },
  {
    path: "/AboutUs",
    component: lazy(() => import("@pages/AboutUs/AboutUs")),
  },
  {
    path: "/Contact",
    component: lazy(() => import("@pages/Contact/Contact")),
  },
  {
    path: "/PaySuccess/:id",
    component: lazy(() => import("@pages/PaySuccess/PaySuccess")),
  },
  {
    path: "/OrderDetail",
    component: lazy(() => import("@pages/OrderDetail/OrderDetail")),
  },
  {
    path: "/reset-password/:token",
    component: lazy(() => import("@pages/ResetPassword/ResetPassword")),
  },
  {
    path: "/Profile",
    component: lazy(() => import("@pages/Profile/Profile")),
  },
  // ==============================
  // ADMIN ROUTES (Giao diện Admin)
  // ==============================
  {
    path: "/admin",
    component: lazy(() => import("@pages/Admin/AdminLayout/AdminLayout")),
    children: [
      // 1. Redirect mặc định: vào /admin tự chuyển sang /admin/dashboard
      {
        path: "",
        component: () => <Navigate to="dashboard" replace />,
      },
      // 2. Dashboard thống kê
      {
        path: "dashboard",
        component: lazy(() => import("@pages/Admin/Dashboard/Dashboard")),
      },
      // 2.5 Quản lý danh mục
      {
        path: "categories",
        component: lazy(() =>
          import("@pages/Admin/CategoryManager/CategoryManager")
        ),
      },
      // 3. Quản lý sản phẩm
      {
        path: "products",
        component: lazy(() =>
          import("@pages/Admin/ProductManager/ProductManager")
        ),
      },
      // 4. Quản lý đơn hàng
      {
        path: "orders",
        component: lazy(() => import("@pages/Admin/OrderManager/OrderManager")),
      },
      // 5. Quản lý người dùng (Khách hàng)
      {
        path: "users",
        component: lazy(() => import("@pages/Admin/UserManager/UserManager")),
      },
      // 6. Quản lý Admin (Chỉ Super Admin)
      {
        path: "managers",
        component: lazy(() => import("@pages/Admin/AdminManager/AdminManager")),
      },
    ],
  },
];

export default routers;
