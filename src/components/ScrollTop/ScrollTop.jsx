import React, { useState, useEffect } from "react";
import styles from "./styles.module.scss";

import { PiArrowUpThin } from "react-icons/pi";

const ScrollTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;

      if (totalHeight > 0) {
        // Đảm bảo progress không vượt quá 100 hoặc nhỏ hơn 0
        const progress = Math.min(
          Math.max((currentScroll / totalHeight) * 100, 0),
          100
        );
        setScrollProgress(progress);
      }

      if (currentScroll > 300) {
        // Hiện khi cuộn qua 300px
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // --- CẤU HÌNH KÍCH THƯỚC MỚI ---
  const size = 60; // Kích thước tổng thể của nút (50x50px)
  const strokeWidth = 1.5; // Độ dày của viền (dày hơn trước)
  const center = size / 2;
  const radius = center - strokeWidth / 2; // Bán kính thực tế của vòng tròn
  const circumference = 2 * Math.PI * radius;

  // Tính toán offset ngược lại để thanh progress chạy theo chiều kim đồng hồ
  // Khi scrollProgress = 0, offset = circumference (ẩn hết)
  // Khi scrollProgress = 100, offset = 0 (hiện hết)
  const strokeDashoffset =
    circumference - (scrollProgress / 100) * circumference;

  return (
    <div
      // Thêm style inline để set kích thước động cho container
      style={{ width: size, height: size }}
      className={`${styles.scrollToTop} ${isVisible ? styles.visible : ""}`}
      onClick={scrollToTop}
    >
      <svg className={styles.progressRing} width={size} height={size}>
        {/* Vòng tròn nền (màu xám, dày) */}
        <circle
          className={styles.progressRingBackground}
          stroke="#e0e0e0" // Màu xám sáng hơn một chút
          strokeWidth={strokeWidth}
          fill="transparent"
          r={radius}
          cx={center}
          cy={center}
        />
        {/* Vòng tròn tiến trình (màu đen, dày, đầu tròn) */}
        <circle
          className={styles.progressRingBar}
          stroke="#000000"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference + " " + circumference}
          style={{ strokeDashoffset }}
          fill="transparent"
          r={radius}
          cx={center}
          cy={center}
          strokeLinecap="round" // QUAN TRỌNG: Bo tròn đầu nét vẽ
        />
      </svg>

      <div className={styles.iconWrapper}>
        <PiArrowUpThin size={22} />
      </div>
    </div>
  );
};

export default ScrollTop;
