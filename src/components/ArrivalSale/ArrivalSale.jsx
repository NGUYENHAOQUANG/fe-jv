import React, { useRef, useState, useEffect } from "react";
import arrivaltext from "../../assets/images/arrivaltext.webp";
import styles from "./styles.module.scss";

function ArrivalSale() {
  const { container, imageBg, imageText } = styles;
  const sectionRef = useRef(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      // Lấy vị trí của khung so với đầu trang
      const sectionTop = sectionRef.current.offsetTop;
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;

      // Logic: Chỉ tính toán khi khung này bắt đầu xuất hiện trên màn hình
      // scrollY + windowHeight > sectionTop: Khi mép dưới màn hình chạm vào khung
      if (scrollY + windowHeight > sectionTop) {
        // Tính khoảng cách đã cuộn qua khung này
        const distance = scrollY - sectionTop;
        setOffset(distance);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const translateX = offset * -0.3;

  return (
    <div className={container} ref={sectionRef}>
      {/* Lớp ảnh nền Parallax */}
      <div className={imageBg}></div>

      {/* Lớp chứa chữ */}
      <div
        className={imageText}
        style={{
          transform: `scale(1.5) translateX(${translateX}px)`,
        }}
      >
        <img src={arrivaltext} alt="Arrival Sale Text" />
      </div>
    </div>
  );
}

export default ArrivalSale;
