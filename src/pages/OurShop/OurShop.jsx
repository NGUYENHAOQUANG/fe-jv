import { useNavigate } from "react-router-dom";
import styles from "./styles.module.scss";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import MainLayout from "@/components/Layout/Layout";
import Banner from "./components/Banner/Banner";
import Filter from "./components/Filter/Filter";
import ListProduct from "./components/ListProduct/ListProduct";

function OurShop() {
  const { container, functionBox, specialText } = styles;
  const navigate = useNavigate();

  return (
    <>
      <Header />
      <MainLayout>
        <div className={container}>
          <div className={functionBox}>
            <div>
              <span onClick={() => navigate("/")}>home &gt;</span>
              <span className={specialText}>shop</span>
            </div>
            <div onClick={() => navigate(-1)}>&lt; Return to previous page</div>
          </div>
        </div>
        <Banner />
        <Filter />
        <ListProduct />
      </MainLayout>
      <Footer />
    </>
  );
}

export default OurShop;
