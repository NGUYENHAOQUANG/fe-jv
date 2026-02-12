import React, { useRef, useState, useEffect } from "react";
import styles from "./styles.module.scss";
import editiorialImage1 from "../../assets/images/editorial1.webp";
import editiorialImage2 from "../../assets/images/editorial2.webp";
import { FaInstagram } from "react-icons/fa";
import { PiArrowRightThin } from "react-icons/pi";
import { useNavigate } from "react-router-dom";
function Editorial() {
  const {
    editorialSection,
    textContent,
    instagramTag,
    titleWrapper,
    description,
    shopButton,
    imageContent,
    imgWrapper1, // Sẽ dùng cho ảnh áo trắng (nhỏ, nằm trên)
    imgWrapper2, // Sẽ dùng cho ảnh váy hoa (to, nằm dưới)
  } = styles;

  const sectionRef = useRef(null);
  const [offset, setOffset] = useState(0);
  const navigate = useNavigate();
  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const sectionRect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const middleOfViewport = windowHeight / 2;
      const middleOfSectionRect = sectionRect.top + sectionRect.height / 2;
      const distanceFromCenter = middleOfViewport - middleOfSectionRect;

      if (sectionRect.top < windowHeight && sectionRect.bottom > 0) {
        setOffset(distanceFromCenter);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Gọi lần đầu để set vị trí ban đầu

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Tăng nhẹ tốc độ để thấy rõ hiệu ứng hơn với layout mới
  const speedFactor = 0.15;

  // Hình 1 (Áo trắng - Foreground): Di chuyển ngược chiều scroll (đi lên khi scroll xuống)
  const translateY1 = offset * -speedFactor;
  // Hình 2 (Váy hoa - Background): Di chuyển cùng chiều scroll (đi xuống khi scroll xuống)
  const translateY2 = offset * speedFactor;
  const handleShopClick = () => {
    navigate("/shop");
  };
  return (
    <section className={editorialSection} ref={sectionRef}>
      <div className={textContent}>
        <div className={instagramTag}>
          <i className="fab fa-instagram">
            <FaInstagram size={28} />
          </i>
          <span>Kate Austen #xportfolio</span>
        </div>
        <div className={titleWrapper}>
          <h2>S-20 Lookbook Editorial.</h2>
        </div>
        <p className={description}>
          XStore Minimal Elementor offers a range of skincare products that are
          feminine, delicate and long-lasting with vitamins and nutritions to
          improve your skin condition.
        </p>
        <button className={shopButton} onClick={handleShopClick}>
          SHOP COLLECTION <PiArrowRightThin className="icon" size={20} />
        </button>
      </div>

      <div className={imageContent}>
        {/* Hình ảnh 2: Váy hoa (Nền sau - LỚN HƠN) */}
        <div
          className={imgWrapper2}
          style={{
            transform: `translateY(${translateY2}px)`,
          }}
        >
          <img src={editiorialImage2} alt="Model in floral dress background" />
        </div>

        {/* Hình ảnh 1: Áo trắng (Nền trước - NHỎ HƠN, NẰM TRÊN) */}
        <div
          className={imgWrapper1}
          style={{
            transform: `translateY(${translateY1}px)`,
          }}
        >
          <img src={editiorialImage1} alt="Model in white shirt foreground" />
        </div>
      </div>
    </section>
  );
}

export default Editorial;
