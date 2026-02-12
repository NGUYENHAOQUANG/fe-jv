import { useContext, useState, useEffect } from "react";
import styles from "./styles.module.scss";
import InputCommon from "../../InputCommon/InputCommon";
import Button from "../../Button/Button";
import { ToastContext } from "../../../contexts/ToastProvider";
import {
  register,
  signIn,
  googleLogin,
  forgotPassword,
} from "@/apis/authService";
import { SideBarContext } from "../../../contexts/SideBarProvider";
import { StoreContext } from "../../../contexts/StoreProvider";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import cookie from "js-cookie";
import { useFormik } from "formik";
import * as Yup from "yup";
import { GoogleLogin } from "@react-oauth/google";
import HeaderSideBar from "../components/HeaderSideBar/HeaderSideBar";
import { FaRegUserCircle, FaUserEdit, FaKey } from "react-icons/fa";

function Login() {
  const {
    container,
    header,
    boxRemember,
    btn,
    lostpw,
    iconLoading,
    googleContainer,
    divider,
  } = styles;

  // State quản lý chế độ hiển thị: 'login' | 'register' | 'forgot'
  const [viewState, setViewState] = useState("login");
  const [checkbox, setCheckbox] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { toast } = useContext(ToastContext);
  const { setIsOpen, handleGetListProductCart } = useContext(SideBarContext);
  const { setUserId } = useContext(StoreContext);

  // --- 1. REMEMBER ME: Tự điền email khi component mount ---
  useEffect(() => {
    const savedEmail = localStorage.getItem("rememberedEmail");
    if (savedEmail) {
      // Đợi formik khởi tạo xong rồi mới set giá trị
      formik.setFieldValue("email", savedEmail);
      setCheckbox(true);
    }
  }, []);

  // --- 2. XỬ LÝ GOOGLE LOGIN ---
  const handleGoogleSuccess = async (credentialResponse) => {
    if (isLoading) return;
    setIsLoading(true);
    try {
      const res = await googleLogin(credentialResponse.credential);
      const { id, token, refreshToken } = res.data;

      setUserId(id);
      setIsOpen(false);
      cookie.set("userId", id);
      cookie.set("accessToken", token);
      cookie.set("refreshToken", refreshToken);

      handleGetListProductCart(id);
      toast.success("Login with Google successfully!");
    } catch (err) {
      console.log(err);
      const errorMessage = err.response?.data?.message || "Google login failed";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  // --- 3. VALIDATION SCHEMA ĐỘNG ---
  const getValidationSchema = () => {
    // Email luôn bắt buộc
    let schema = {
      email: Yup.string().required("Username or email is required"),
    };

    // Password bắt buộc trừ khi đang ở chế độ Quên Mật Khẩu
    if (viewState !== "forgot") {
      schema.password = Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("Password is required");
    }

    // Confirm Password chỉ bắt buộc khi Đăng Ký
    if (viewState === "register") {
      schema.confirmPassword = Yup.string().oneOf(
        [Yup.ref("password"), null],
        "Passwords must match"
      );
    }

    return Yup.object(schema);
  };

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
      confirmPassword: "",
    },
    enableReinitialize: true, // Cho phép cập nhật initialValues khi state thay đổi
    validationSchema: getValidationSchema(), // Schema động
    onSubmit: async (values) => {
      if (isLoading) return;
      const { email: username, password } = values;
      setIsLoading(true);

      try {
        // --- LOGIC QUÊN MẬT KHẨU ---
        if (viewState === "forgot") {
          const res = await forgotPassword(username.trim());
          toast.success(res.data?.message || "Reset link sent to your email");
          setViewState("login"); // Quay về login sau khi gửi thành công
        }

        // --- LOGIC ĐĂNG KÝ & TỰ ĐỘNG ĐĂNG NHẬP ---
        else if (viewState === "register") {
          // Bước 1: Đăng ký
          await register({
            username: username.trim(),
            password: password.trim(),
          });

          // Bước 2: Đăng nhập ngay lập tức
          const resLogin = await signIn({
            username: username.trim(),
            password: password.trim(),
          });

          const { id, token, refreshToken } = resLogin.data;

          // Bước 3: Lưu thông tin và chuyển hướng
          setUserId(id);
          setIsOpen(false);
          cookie.set("userId", id);
          cookie.set("accessToken", token);
          cookie.set("refreshToken", refreshToken);

          handleGetListProductCart(id);
          toast.success("Register & Login successfully!");

          // Reset form và chuyển về state login để UI đồng bộ (dù modal đã đóng)
          formik.resetForm();
          setViewState("login");
        }

        // --- LOGIC ĐĂNG NHẬP THÔNG THƯỜNG ---
        else {
          const res = await signIn({
            username: username.trim(),
            password: password.trim(),
          });

          const { id, token, refreshToken } = res.data;

          // Xử lý Remember Me
          if (checkbox) {
            localStorage.setItem("rememberedEmail", username.trim());
          } else {
            localStorage.removeItem("rememberedEmail");
          }

          setUserId(id);
          setIsOpen(false);
          cookie.set("userId", id);
          cookie.set("accessToken", token);
          cookie.set("refreshToken", refreshToken);

          handleGetListProductCart(id);
          toast.success("Sign in successfully");
        }
      } catch (err) {
        const errorMessage = err.response?.data?.message || "Action failed";
        toast.error(errorMessage);
      } finally {
        setIsLoading(false);
      }
    },
  });

  // Chuyển đổi giữa các chế độ Login / Register / Forgot
  const handleToggleMode = (mode) => {
    setViewState(mode);
    formik.setErrors({}); // Xóa lỗi cũ khi chuyển tab
    if (mode === "forgot") {
      formik.setFieldValue("password", ""); // Xóa pass để tránh lỗi validate
    }
  };

  const handleCheckbox = () => {
    setCheckbox(!checkbox);
  };

  // Render tiêu đề Header dựa trên viewState
  const renderHeader = () => {
    switch (viewState) {
      case "register":
        return (
          <HeaderSideBar icon={<FaUserEdit size={25} />} title={"Register"} />
        );
      case "forgot":
        return (
          <HeaderSideBar icon={<FaKey size={25} />} title={"Reset Password"} />
        );
      default:
        return (
          <HeaderSideBar
            icon={<FaRegUserCircle size={25} />}
            title={"Sign in"}
          />
        );
    }
  };

  return (
    <div className={container}>
      <form onSubmit={formik.handleSubmit}>
        <div className={header}>{renderHeader()}</div>

        {/* --- INPUT EMAIL (Luôn hiện) --- */}
        <InputCommon
          id="email"
          label={
            viewState === "forgot" ? "Enter your email" : "Username or email"
          }
          type="text"
          isRequired
          formik={formik}
        />

        {/* --- INPUT PASSWORD (Ẩn khi quên mật khẩu) --- */}
        {viewState !== "forgot" && (
          <InputCommon
            id="password"
            label={"Password"}
            type={"password"}
            isRequired
            formik={formik}
          />
        )}

        {/* --- INPUT CONFIRM PASSWORD (Chỉ hiện khi đăng ký) --- */}
        {viewState === "register" && (
          <InputCommon
            id="confirmPassword"
            label={"Confirm password"}
            type={"password"}
            isRequired
            formik={formik}
          />
        )}

        {/* --- REMEMBER ME (Chỉ hiện khi đăng nhập) --- */}
        {viewState === "login" && (
          <div className={boxRemember}>
            <input
              type="checkbox"
              checked={checkbox}
              onChange={handleCheckbox}
            />
            <span onClick={handleCheckbox}>Remember me</span>
          </div>
        )}

        {/* --- SUBMIT BUTTON --- */}
        <div className={btn}>
          <Button
            disabled={isLoading}
            content={
              isLoading ? (
                <AiOutlineLoading3Quarters className={iconLoading} />
              ) : viewState === "register" ? (
                "REGISTER"
              ) : viewState === "forgot" ? (
                "SEND RESET LINK"
              ) : (
                "SIGN IN"
              )
            }
            type="submit"
          />
        </div>
      </form>

      {/* --- GOOGLE LOGIN (Ẩn khi quên mật khẩu) --- */}
      {viewState !== "forgot" && (
        <>
          <div className={divider}>
            <span>OR</span>
          </div>

          <div className={googleContainer}>
            <GoogleLogin
              key="google-login-btn" // Thêm key để force re-render nếu cần
              onSuccess={handleGoogleSuccess}
              onError={() => {
                toast.error("Google Login Failed");
              }}
              useOneTap
              type="standard"
              theme="outline"
              size="large"
              text="signin_with"
              shape="rectangular"
              width="100%"
            />
          </div>
        </>
      )}

      {/* --- CÁC LIÊN KẾT ĐIỀU HƯỚNG --- */}
      <div
        className={lostpw}
        style={{
          marginTop: "15px",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        {/* Nút chuyển đổi Login <-> Register */}
        {viewState === "login" ? (
          <span onClick={() => handleToggleMode("register")}>
            Don't have an account? <b>Register</b>
          </span>
        ) : viewState === "register" ? (
          <span onClick={() => handleToggleMode("login")}>
            Already have an account? <b>Sign in</b>
          </span>
        ) : (
          <span onClick={() => handleToggleMode("login")}>
            Back to <b>Sign in</b>
          </span>
        )}

        {/* Nút chuyển sang Forgot Password (chỉ hiện ở Login) */}
        {viewState === "login" && (
          <span onClick={() => handleToggleMode("forgot")}>
            Lost your password?
          </span>
        )}
      </div>
    </div>
  );
}

export default Login;
