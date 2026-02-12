import Mainlayout from "@components/Layout/Layout";
import styles from "./styles.module.scss";
import img_1 from "../../assets/images/sale_img_1.webp";
import img_2 from "../../assets/images/sale_img_2.webp";
import Button from "../Button/Button";
import useTranlateXImage from "../../hooks/useTranslateXImage";
function SaleHomepage() {
  const { container, containerImage, title, content, des } = styles;
  const { translateXPosition } = useTranlateXImage();
  return (
    <div className={container}>
      <div
        className={containerImage}
        style={{
          transform: `translateX(${translateXPosition}px)`,
          transition: "all 0.8s ease-in-out",
        }}
      >
        <img src={img_1} alt="image" />
      </div>

      <div className={content}>
        <h2 className={title}>Sale of the year</h2>
        <p className={des}>
          Libero sed faucibus facilisis fermentum. Est nibh sed massa sodales.
        </p>
        <Button content={"Read more"} isPrimary={false} />
      </div>

      <div
        className={containerImage}
        style={{
          transform: `translateX(${-translateXPosition}px)`,
          transition: "all 0.8s ease-in-out",
        }}
      >
        <img src={img_2} alt="image" />
      </div>
    </div>
  );
}

export default SaleHomepage;
