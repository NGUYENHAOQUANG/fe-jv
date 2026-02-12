import { useContext, useEffect } from "react";
import Header from "@components/Header/Header";
import Footer from "@components/Footer/Footer";
import Steps from "./components/Steps/Steps";
import Content from "./components/Content/Content";
import MainLayout from "@components/Layout/Layout";
import TableList from "./components/TableList/TableList";
import styles from "./styles.module.scss";
import { SideBarContext } from "@contexts/SideBarProvider";
import CartEmpty from "./components/CartEmpty/CartEmpty";
import ContentStep from "./components/ContentStep";
import { useLocation } from "react-router-dom"; // ← THÊM
import { StepperContext } from "@contexts/StepperProvider"; // ← THÊM

// src/pages/Cart/Cart.jsx
// src/pages/Cart/Cart.jsx
function Cart() {
  const { container } = styles;
  const { listProduct } = useContext(SideBarContext);
  const { setCurrentStep } = useContext(StepperContext);
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const hasQRParams = params.has("id") && params.has("totalAmount");

  useEffect(() => {
    if (!hasQRParams && listProduct.length > 0) {
      setCurrentStep(1);
    }
  }, [hasQRParams, listProduct.length, setCurrentStep]);

  const shouldShowContent = hasQRParams || listProduct.length > 0;

  // QUAN TRỌNG: Truyền total = 1 khi QR Pay để Steps luôn hiển thị
  const displayTotal = hasQRParams ? 1 : listProduct.length;

  return (
    <>
      <Header />
      <Steps total={displayTotal} />
      <MainLayout>
        {shouldShowContent ? (
          <div className={container}>
            <ContentStep />
          </div>
        ) : (
          <CartEmpty />
        )}
      </MainLayout>
      <Footer />
    </>
  );
}
export default Cart;
