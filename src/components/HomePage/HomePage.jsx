import Header from "../Header/Header";
import Banner from "../Banner/Banner";
import styles from "./styles.module.scss";
import Info from "../Info/Info";
import AdvangeHealine from "../AdvangeHealine/AdvangeHealine";
import HeadingListProduct from "../HeadingListProduct/HeadingListProduct";
import PopularProduct from "../PopularProduct/PopularProduct";
import { getProducts } from "../../apis/productService";
import SaleHomepage from "../SaleHomepage/SaleHomepage";
import ArrivalSale from "../ArrivalSale/ArrivalSale";
import Footer from "../Footer/Footer";
import Editorial from "../Editorial/Editorial";
import { useEffect, useState } from "react";
import Slider from "../../pages/AboutUs/components/Slider/Slider";
export default function HomePage() {
  const { container } = styles;
  const [listProduct, setListProduct] = useState([]);
  const query = { sortType: 0, page: 1, limit: 10 };

  useEffect(() => {
    getProducts(query).then((res) => setListProduct(res.contents));
  }, []);

  return (
    <div className={container}>
      <Header />
      <Banner />
      <Info />
      <AdvangeHealine />
      <HeadingListProduct data={listProduct.slice(0, 2)} />
      <PopularProduct data={listProduct.slice(2, listProduct.length)} />
      <SaleHomepage />
      <ArrivalSale />
      <Editorial />
      <Slider />
      <Footer />
    </div>
  );
}
