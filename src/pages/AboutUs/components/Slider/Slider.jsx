import React from "react";
import image1 from "@assets/images/img_slider1.webp";
import image2 from "@assets/images/img_slider2.webp";
import image3 from "@assets/images/img_slider3.webp";
import image4 from "@assets/images/img_slider4.webp";
import image5 from "@assets/images/img_slider5.webp";
import image6 from "@assets/images/img_slider6.webp";
import styles from "./styles.module.scss";
function Slider() {
  const { container, track, card } = styles;
  return (
    <div className={container}>
      <div className={track}>
        <img className={card} src={image1} alt="slider1" />
        <img className={card} src={image2} alt="slider2" />
        <img className={card} src={image3} alt="slider3" />
        <img className={card} src={image4} alt="slider4" />
        <img className={card} src={image5} alt="slider5" />
        <img className={card} src={image6} alt="slider6" />
        <img className={card} src={image1} alt="slider1" />
        <img className={card} src={image2} alt="slider2" />
        <img className={card} src={image3} alt="slider3" />
        <img className={card} src={image4} alt="slider4" />
        <img className={card} src={image5} alt="slider5" />
        <img className={card} src={image6} alt="slider6" />
        <img className={card} src={image6} alt="slider6" />
        <img className={card} src={image1} alt="slider1" />
        <img className={card} src={image2} alt="slider2" />
        <img className={card} src={image3} alt="slider3" />
        <img className={card} src={image4} alt="slider4" />
        <img className={card} src={image5} alt="slider5" />
        <img className={card} src={image6} alt="slider6" />
      </div>
    </div>
  );
}

export default Slider;
