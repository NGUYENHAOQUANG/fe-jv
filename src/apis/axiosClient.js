import axios from "axios";
import Cookies from "js-cookie";

const axiosClient = axios.create({
  // baseURL: "https://be-project-reactjs.vercel.app/api/v1/",
  // baseURL: "http://localhost:5000/api/",
  // baseURL: "https://e-comerce-16ew.onrender.com/api/",
  baseURL: "https://ecomerce-jv.onrender.com/api/",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// gửi access token cùn vói request
axiosClient.interceptors.request.use(
  // config là đối tượng cấu hình request
  async (config) => {
    // console.log(config);
    const token = Cookies.get("accessToken");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

axiosClient.interceptors.response.use(
  (res) => {
    return res; // nếu thành công => trả về response luôn
  },
  async (err) => {
    const originalConfig = err.config; // lưu lại request gốc

    // ==================================================================
    // --- PHẦN MỚI THÊM: XỬ LÝ KHI TÀI KHOẢN BỊ KHÓA (LỖI 403) ---
    // ==================================================================
    if (err.response && err.response.status === 403) {
      const msg = err.response.data?.message || "";

      // Kiểm tra message từ Backend có chứa từ khóa liên quan đến việc bị khóa không
      // (Khớp với message bạn trả về từ Backend: "Tài khoản... đã bị khóa...")
      if (
        msg.toLowerCase().includes("khóa") ||
        msg.toLowerCase().includes("blocked") ||
        msg.toLowerCase().includes("lock")
      ) {
        // 1. Xóa sạch mọi thông tin đăng nhập
        Cookies.remove("accessToken");
        Cookies.remove("refreshToken");
        Cookies.remove("userId");

        // 2. Thông báo cho người dùng
        alert(
          "Tài khoản của bạn đã bị khóa bởi quản trị viên. vui lòng liên hệ để biết thêm chi tiết.",
        );

        // 3. Force reload trang về trang chủ (Login)
        window.location.href = "/";

        return Promise.reject(err);
      }
    }
    // ==================================================================

    // Nếu server trả về lỗi 401 (Unauthorized)
    // và request chưa được retry lần nào (_retry là flag để tránh lặp vô hạn)
    if (err.response && err.response.status === 401 && !originalConfig._retry) {
      originalConfig._retry = true;

      const refreshToken = Cookies.get("refreshToken");
      // Lấy refreshToken từ cookie (nếu có)

      if (!refreshToken) return Promise.reject(err);

      try {
        const res = await axiosClient.post("/refresh-token", {
          token: refreshToken,
        });

        const newAccessToken = res.data.accessToken;

        Cookies.set("accessToken", newAccessToken);

        originalConfig.headers.Authorization = `Bearer ${newAccessToken}`;

        return axiosClient(originalConfig);
      } catch (err) {
        // Nếu refresh token cũng lỗi thì xóa hết và bắt đăng nhập lại
        Cookies.remove("accessToken");
        Cookies.remove("refreshToken");
        Cookies.remove("userId");
        return Promise.reject(err);
      }
    }
    return Promise.reject(err);
  },
);

export default axiosClient;
