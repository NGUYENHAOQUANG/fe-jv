import React, { use, useEffect, useState } from "react";
import styles from "./styles.module.scss";
import MainLayout from "@components/Layout/Layout";
import Header from "@components/Header/Header";
import Footer from "@components/Footer/Footer";
import ImageProduct from "./components/ImageProduct/ImageProduct";
import InfoProduct from "./components/InfoProduct/InfoProduct";
import { useNavigate, useParams } from "react-router-dom";
import RelativeProduct from "./components/RelativeProduct/RelativeProduct";
import {
  getDetailsProduct,
  getRelativeProducts,
} from "../../apis/productService";

function DetailProduct() {
  // 1. Thêm relatedProductWrapper vào đây
  const {
    container,
    functionBox,
    specialText,
    contentContainer,
    relatedProductWrapper,
  } = styles;

  const [dataProductDetail, setDataProductDetail] = useState([]);
  const [dataRelatedProducts, setDataRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const prams = useParams();

  const handleFetchData = async () => {
    try {
      setLoading(true);
      document.body.style.overflow = "hidden";
      if (prams.id) {
        const response = await getDetailsProduct(prams.id);
        const res = await getRelativeProducts(prams.id);
        setDataProductDetail(response);
        setDataRelatedProducts(res);
        console.log("res", res);
        setLoading(false);
        document.body.style.overflow = "unset";
      }
    } catch (error) {
      console.log("error", error);
      setLoading(false);
      document.body.style.overflow = "unset";
    }
  };

  useEffect(() => {
    handleFetchData();
  }, [prams.id]);

  console.log(dataProductDetail);
  return (
    <>
      <Header />
      <MainLayout>
        <div className={container}>
          <div className={functionBox}>
            <div>
              <span onClick={() => navigate("/")}>home &gt; </span>
              <span className={specialText}>Shop</span>
            </div>
            <div onClick={() => navigate(-1)}>&lt; Return to previous page</div>
          </div>
        </div>

        <div className={contentContainer}>
          <ImageProduct data={dataProductDetail} loading={loading} />
          <InfoProduct information={dataProductDetail} loading={loading} />
        </div>

        {/* 2. Bọc RelativeProduct trong div có class relatedProductWrapper */}
        <div className={relatedProductWrapper}>
          <RelativeProduct data={dataRelatedProducts} />
        </div>
      </MainLayout>
      <Footer />
    </>
  );
}

export default DetailProduct;
