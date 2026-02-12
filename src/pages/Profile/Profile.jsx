import React, { useEffect, useState, useContext } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import styles from "./styles.module.scss";
import InputCustom from "@components/InputCommon2/Input";
import Button from "@components/Button/Button";
import Header from "@components/Header/Header";
import Footer from "@components/Footer/Footer";
import { StoreContext } from "@/contexts/StoreProvider";
import axiosClient from "@/apis/axiosClient";
import Loading from "@/components/Loading/Loading";
import axios from "axios"; // Dùng axios để gọi API tỉnh thành giống Checkout

const Profile = () => {
  const { userInfo, setUserInfo } = useContext(StoreContext);
  const [isLoading, setIsLoading] = useState(false);

  // Khởi tạo là mảng rỗng [] để tránh lỗi map ngay từ đầu
  const [cities, setCities] = useState([]);
  const [states, setStates] = useState([]);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      country: "Vietnam", // Mặc định giống Checkout
    },
  });

  // 1. Tự động điền thông tin từ Database vào Form (nếu đã có)
  useEffect(() => {
    if (userInfo) {
      setValue("firstName", userInfo.firstName || "");
      setValue("lastName", userInfo.lastName || "");
      setValue("phone", userInfo.phone || "");
      setValue("email", userInfo.email || "");
      setValue("street", userInfo.street || "");
      setValue("apartment", userInfo.apartment || "");
      setValue("cities", userInfo.cities || ""); // Mã thành phố
      setValue("state", userInfo.state || ""); // Mã quận/huyện
      setValue("zipCode", userInfo.zipCode || "");
      setValue("country", userInfo.country || "Vietnam");
    }
  }, [userInfo, setValue]);

  // 2. Logic lấy danh sách Tỉnh/Thành phố (Copy y chang Checkout)
  const updateCities = (data) => {
    if (!data) return;
    const cityOptions = data.map((item) => ({
      label: item.name,
      value: item.codename,
    }));
    setCities(cityOptions);
  };

  useEffect(() => {
    const fetchCities = async () => {
      try {
        if (!localStorage.getItem("listCities")) {
          const res = await axios.get(
            "https://provinces.open-api.vn/api/?depth=2"
          );
          localStorage.setItem("listCities", JSON.stringify(res.data));
          updateCities(res.data);
        } else {
          const data = JSON.parse(localStorage.getItem("listCities"));
          updateCities(data);
        }
      } catch (error) {
        console.error("Lỗi tải tỉnh thành:", error);
      }
    };
    fetchCities();
  }, []);

  // 3. Logic lấy Quận/Huyện khi chọn Tỉnh/Thành (Copy y chang Checkout)
  useEffect(() => {
    const selectedCity = watch("cities");

    if (!selectedCity || !localStorage.getItem("listCities")) {
      setStates([]);
      return;
    }

    try {
      const data = JSON.parse(localStorage.getItem("listCities"));
      const cityData = data.find((item) => item.codename === selectedCity);

      if (cityData?.districts) {
        const stateOptions = cityData.districts.map((item) => ({
          label: item.name,
          value: item.codename,
        }));
        setStates(stateOptions);
      } else {
        setStates([]);
      }
    } catch (error) {
      console.error("Lỗi xử lý quận huyện:", error);
      setStates([]);
    }
  }, [watch("cities")]);

  // 4. Hàm Lưu thông tin vào Database
  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      // Gọi API cập nhật thông tin user
      const res = await axiosClient.put("/user/profile", data);

      // Cập nhật lại Context ngay lập tức để trang Checkout nhận diện được
      setUserInfo(res.data.data);

      toast.success("Đã lưu thông tin cài đặt thành công!");
    } catch (error) {
      console.error(error);
      toast.error("Lưu thông tin thất bại.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <Header />
      <div
        className={styles.container}
        style={{
          marginTop: "120px",
          marginBottom: "50px",
          maxWidth: "800px",
          marginLeft: "auto",
          marginRight: "auto",
          padding: "30px",
        }}
      >
        <h2 style={{ marginBottom: "20px", textAlign: "center" }}>
          Cài Đặt Thông Tin Chung
        </h2>
        <p style={{ textAlign: "center", marginBottom: "30px", color: "#666" }}>
          Thông tin này sẽ được tự động điền khi bạn thanh toán.
        </p>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className={styles.formRow}>
            <InputCustom
              label="Họ (First Name)"
              type="text"
              register={register("firstName", {
                required: "Vui lòng nhập tên",
              })}
              isError={errors.firstName}
            />
            <InputCustom
              label="Tên (Last Name)"
              type="text"
              register={register("lastName", { required: "Vui lòng nhập họ" })}
              isError={errors.lastName}
            />
          </div>

          <div className={styles.formRow}>
            <InputCustom
              label="Email"
              type="email"
              register={register("email", { required: "Vui lòng nhập email" })}
              isError={errors.email}
            />
            <InputCustom
              label="Số điện thoại"
              type="text"
              register={register("phone", { required: "Vui lòng nhập SĐT" })}
              isError={errors.phone}
            />
          </div>

          <div className={styles.inputGroup}>
            <InputCustom
              label="Địa chỉ (Số nhà, đường)"
              type="text"
              register={register("street", {
                required: "Vui lòng nhập địa chỉ",
              })}
              isError={errors.street}
            />
          </div>

          <div className={styles.formRow}>
            <InputCustom
              label="Căn hộ (Tùy chọn)"
              type="text"
              register={register("apartment")}
            />

            {/* QUAN TRỌNG: Kiểm tra mảng trước khi truyền để chặn lỗi map */}
            <InputCustom
              label="Thành phố (City)"
              dataOptions={Array.isArray(cities) ? cities : []}
              register={register("cities", {
                required: "Vui lòng chọn thành phố",
              })}
              isError={errors.cities}
            />
          </div>

          <div className={styles.formRow}>
            {/* QUAN TRỌNG: Kiểm tra mảng trước khi truyền để chặn lỗi map */}
            <InputCustom
              label="Quận / Huyện"
              dataOptions={Array.isArray(states) ? states : []}
              register={register("state", {
                required: "Vui lòng chọn quận/huyện",
              })}
              isError={errors.state}
            />
            <InputCustom
              label="Mã bưu điện (Zip Code)"
              type="text"
              register={register("zipCode", {
                required: "Vui lòng nhập Zip Code",
              })}
              isError={errors.zipCode}
            />
          </div>

          <div className={styles.inputGroup}>
            <InputCustom
              label="Quốc gia"
              dataOptions={[{ value: "Vietnam", label: "Vietnam" }]}
              register={register("country", { required: true })}
              isError={errors.country}
            />
          </div>

          <Button
            content={isLoading ? <Loading /> : "Lưu Thông Tin"}
            type="submit"
            style={{ width: "100%", marginTop: "20px" }}
          />
        </form>
      </div>
      <Footer />
    </div>
  );
};

export default Profile;
