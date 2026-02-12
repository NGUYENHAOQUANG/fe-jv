import { useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom"; // Cần cái này để lấy Token từ URL
import { resetPassword } from "@/apis/authService"; // Import hàm API resetPassword
import { toast } from "react-toastify";
import styles from "./styles.module.scss";
import Button from "../../components/Button/Button";
import InputCommon from "../../components/InputCommon/InputCommon";
import { useFormik } from "formik";
import * as Yup from "yup";
import HeaderSideBar from "../../components/ContentSideBar/components/HeaderSideBar/HeaderSideBar";
import { FaKey } from "react-icons/fa";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { SideBarContext } from "@/contexts/SideBarProvider";
function ResetPassword() {
  const { token } = useParams(); // Lấy chuỗi token dài loằng ngoằng từ URL
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const { setIsOpen, setType } = useContext(SideBarContext);
  // Tận dụng lại class css của Login cho nhanh
  const { container, header, btn, iconLoading } = styles;

  const formik = useFormik({
    initialValues: {
      newPassword: "",
      confirmNewPassword: "",
    },
    validationSchema: Yup.object({
      newPassword: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("New Password is required"),
      confirmNewPassword: Yup.string()
        .oneOf([Yup.ref("newPassword"), null], "Passwords must match")
        .required("Confirm Password is required"),
    }),
    onSubmit: async (values) => {
      setIsLoading(true);
      try {
        // Gọi API gửi Token + Mật khẩu mới về Backend
        const res = await resetPassword(token, values.newPassword);
        toast.success(res.data.message);

        // Thành công thì chuyển về trang Login
        // 1. Chuyển về trang chủ
        navigate("/");

        // 2. Thiết lập nội dung Sidebar là Login
        setType("login");

        // 3. Mở Sidebar lên
        setIsOpen(true);
      } catch (err) {
        toast.error(
          err.response?.data?.message ||
            "Reset password failed. Token might be expired."
        );
      } finally {
        setIsLoading(false);
      }
    },
  });

  return (
    <div className={container} style={{ padding: "20px" }}>
      <form onSubmit={formik.handleSubmit}>
        <div className={header}>
          <HeaderSideBar
            icon={<FaKey size={25} />}
            title={"Set New Password"}
          />
        </div>

        <InputCommon
          id="newPassword"
          label="New Password"
          type="password"
          isRequired
          formik={formik}
        />

        <InputCommon
          id="confirmNewPassword"
          label="Confirm New Password"
          type="password"
          isRequired
          formik={formik}
        />

        <div className={btn}>
          <Button
            disabled={isLoading}
            content={
              isLoading ? (
                <AiOutlineLoading3Quarters className={iconLoading} />
              ) : (
                "UPDATE PASSWORD"
              )
            }
            type="submit"
          />
        </div>
      </form>
    </div>
  );
}

export default ResetPassword;
