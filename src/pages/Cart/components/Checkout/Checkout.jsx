import { createOrder } from "@/apis/orderService";
import RightBody from "@/pages/Cart/components/Checkout/RightBody";
import InputCustom from "@components/InputCommon2/Input";
import axios from "axios";
import cls from "classnames";
import { useContext, useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import styles from "./Styles.module.scss";
import { useNavigate } from "react-router-dom";
import { deleteCartAll } from "@/apis/cartService";
import Cookies from "js-cookie";
import { StepperContext } from "@/contexts/StepperProvider";
import { SideBarContext } from "@/contexts/SideBarProvider";
import { StoreContext } from "@/contexts/StoreProvider"; // Import StoreContext

function Checkout() {
  const { container, leftBody, row, row2Column } = styles;

  const [cities, setCities] = useState([]);
  const [states, setStates] = useState([]);
  const [paymentMethods, setPaymentMethods] = useState("cod");
  const navigate = useNavigate();
  const { setCurrentStep } = useContext(StepperContext);
  const { handleGetListProductCart } = useContext(SideBarContext);
  const { userInfo } = useContext(StoreContext); // Lấy userInfo từ Context
  const [isLoading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue, // Cần hàm này để set giá trị thủ công
    formState: { errors },
  } = useForm({
    defaultValues: {
      country: "Vietnam",
    },
  });
  const formRef = useRef();

  // --- AUTO-FILL DATA TỪ USER PROFILE ---
  useEffect(() => {
    if (userInfo) {
      setValue("firstName", userInfo.firstName || "");
      setValue("lastName", userInfo.lastName || "");
      setValue("companyName", userInfo.companyName || "");
      setValue("country", userInfo.country || "Vietnam");
      setValue("street", userInfo.street || "");
      setValue("apartment", userInfo.apartment || "");
      setValue("cities", userInfo.cities || "");
      setValue("state", userInfo.state || "");
      setValue("phone", userInfo.phone || "");
      setValue("zipCode", userInfo.zipCode || "");
      // Ưu tiên email trong profile, nếu không có thì lấy username (nếu là email)
      setValue(
        "email",
        userInfo.email ||
          (userInfo.username.includes("@") ? userInfo.username : "") ||
          "",
      );
    }
  }, [userInfo, setValue]);
  // -------------------------------------

  const handleExternalSubmit = () => {
    formRef.current.requestSubmit();
  };

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const allData = {
        ...data,
        paymentMethods,
        paymentMethods,
      };

      const res = await createOrder(allData);

      const userId = Cookies.get("userId");
      if (userId) {
        await deleteCartAll(userId);
        handleGetListProductCart(userId);
      }
      if (paymentMethods === "cod") {
        navigate(`/PaySuccess/${res.data.data._id}`);
      } else {
        if (paymentMethods === "qr") {
          setCurrentStep(3);
          navigate(
            `/Cart?id=${res.data.data._id}&totalAmount=${res.data.data.totalAmount}`,
          );
        }
      }
    } catch (error) {
      console.error("Lỗi khi tạo đơn hàng:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateCities = (data) => {
    const cityOptions = data.map((item) => ({
      label: item.name,
      value: item.codename,
    }));
    setCities(cityOptions);
  };

  useEffect(() => {
    if (!localStorage.getItem("listCities")) {
      axios.get("https://provinces.open-api.vn/api/?depth=2").then((res) => {
        localStorage.setItem("listCities", JSON.stringify(res.data));
        updateCities(res.data);
      });
    } else {
      const data = JSON.parse(localStorage.getItem("listCities"));
      updateCities(data);
    }
  }, []);

  useEffect(() => {
    const selectedCity = watch("cities");

    if (!selectedCity || !localStorage.getItem("listCities")) {
      setStates([]);
      return;
    }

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
  }, [watch("cities")]);

  return (
    <div className={container}>
      <div className={leftBody}>
        <form ref={formRef} onSubmit={handleSubmit(onSubmit)}>
          <div className={cls(row, row2Column)}>
            <InputCustom
              label={"First Name"}
              type={"text"}
              isRequired
              register={register("firstName", {
                required: true,
                maxLength: 25,
              })}
              isError={errors.firstName}
            />
            <InputCustom
              label={"Last Name"}
              type={"text"}
              isRequired
              register={register("lastName", { required: true, maxLength: 25 })}
              isError={errors.lastName}
            />
          </div>

          <div className={row}>
            <InputCustom
              label={"Company Name (optional)"}
              type={"text"}
              register={register("companyName")}
            />
          </div>

          <div className={row}>
            <InputCustom
              label={"Country / Region"}
              dataOptions={[{ value: "Vietnam", label: "Vietnam" }]}
              isRequired
              register={register("country", { required: true })}
              isError={errors.country}
            />
          </div>

          <div className={row}>
            <InputCustom
              label={"Street address"}
              type={"text"}
              isRequired
              register={register("street", { required: true })}
              isError={errors.street}
            />
          </div>

          <div className={row}>
            <InputCustom
              label={"apartment"}
              type={"text"}
              isShowlabel={false}
              register={register("apartment")}
            />
          </div>

          <div className={row}>
            <InputCustom
              label={"Town / City"}
              dataOptions={cities}
              isRequired
              register={register("cities", { required: true })}
              isError={errors.cities}
            />
          </div>

          <div className={row}>
            <InputCustom
              label={"State"}
              dataOptions={states}
              isRequired
              register={register("state", { required: true })}
              isError={errors.state}
            />
          </div>

          <div className={row}>
            <InputCustom
              label={"Phone"}
              type={"text"}
              isRequired
              register={register("phone", { required: true })}
              isError={errors.phone}
            />
          </div>

          <div className={row}>
            <InputCustom
              label={"ZIP code"}
              type={"text"}
              isRequired
              register={register("zipCode", { required: true })}
              isError={errors.zipCode}
            />
          </div>

          <div className={row}>
            <InputCustom
              label={"Email Address"}
              type={"text"}
              isRequired
              register={register("email", { required: true })}
              isError={errors.email}
            />
          </div>
        </form>
      </div>

      <RightBody
        handleExternalSubmit={handleExternalSubmit}
        setPaymentMethods={setPaymentMethods}
        isLoading={isLoading}
      />
    </div>
  );
}

export default Checkout;
