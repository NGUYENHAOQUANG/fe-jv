import React, { useState } from "react";
import styles from "./styles.module.scss";
import { useNavigate } from "react-router-dom";
import Button from "@/components/Button/Button.jsx";
import about_us1 from "@assets/images/about_us1.webp";
import about_us2 from "@assets/images/about_us2.webp";
import useScrollImage from "../../../../hooks/useScrollImage";

function ContentTitle() {
  const {
    header,
    container,
    containerInner,
    imageBox,
    contentBox,
    title,
    subTitle,
    breadcrumb,
  } = styles;
  const [isHover, setIsHover] = useState(false);
  const { stranlateY } = useScrollImage();
  const navigate = useNavigate();

  return (
    <div className={container}>
      <div className={header}>
        <span
          className={breadcrumb}
          style={{ opacity: isHover ? 0.3 : 0.5 }}
          onMouseEnter={() => setIsHover(true)}
          onMouseLeave={() => setIsHover(false)}
          onClick={() => navigate("/")}
        >
          Home &gt;
        </span>
        About Us
      </div>

      {/* Đã chuyển inline style sang class containerInner */}
      <div className={containerInner}>
        <div className={imageBox}>
          <img
            src={about_us2}
            alt="image"
            style={{
              transform: `translateY(${stranlateY}px)`,
              transition: "transform 0.5s ease",
            }}
          />
          <img
            src={about_us1}
            alt="image"
            style={{
              transform: `translateY(-${stranlateY}px)`,
              transition: "transform 0.5s ease",
            }}
          />
        </div>

        <div className={contentBox}>
          <p className={title}>
            Quality, Consciousness and <br /> Versatile Design.
          </p>
          <p className={subTitle}>
            Over 25 years of experience, we have crafted thousands of strategic
            discovery process that enable us to peel back the layer which enable
            us to understand, connect.
          </p>
          <Button content="Go to Shop" onClick={() => navigate("/Shop")}>
            Go to Shop
          </Button>
        </div>
      </div>
    </div>
  );
}

export default ContentTitle;
