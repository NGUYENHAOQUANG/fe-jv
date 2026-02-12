import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { SideBarContext } from "@contexts/SideBarProvider";
import { useContext } from "react";
import { GrFormNext } from "react-icons/gr";
import { GrFormPrevious } from "react-icons/gr";
import "./styles.css";
export default function SimpleSlider() {
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    nextArrow: <GrFormNext />,
    prevArrow: <GrFormPrevious />,
  };

  const { detailsProduct } = useContext(SideBarContext);

  return (
    <Slider {...settings}>
      {detailsProduct.images.map((items) => (
        <div>
          <img src={items} alt="" />
        </div>
      ))}
    </Slider>
  );
}
