import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./styles.css";
import { GrFormNext } from "react-icons/gr";
import { GrFormPrevious } from "react-icons/gr";
import { ProductItems } from "@components/ProductItems/ProductItems ";
import styles from "./styles.module.scss";

export default function SimpleSlider({ data }) {
  var settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    nextArrow: <GrFormNext />,
    prevArrow: <GrFormPrevious />,
  };

  return (
    <div>
      <p
        style={{
          fontSize: "24px",
          color: "#333333",
          marginBottom: "20px",
          marginTop: "60px",
          textAlign: "center",
        }}
      >
        Related products
      </p>
      <Slider {...settings}>
        {data?.relatedProducts?.map((item) => (
          <div key={item.id}>
            <ProductItems
              src={item.images[0]}
              prevSrc={item.images[1]}
              name={item.name}
              prices={item.price}
              details={item}
              isOurShop={item.isOurShop}
            />
          </div>
        ))}
      </Slider>
    </div>
  );
}
