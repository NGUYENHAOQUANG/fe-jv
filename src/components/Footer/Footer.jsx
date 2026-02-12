import React from "react";
import styles from "./styles.module.scss";
import logo from "@/assets/icons/images/Footer_Logo.webp";
import payment from "@/assets/icons/images/checkout_icon_footer.webp";
// Import data mới tách
import { footerShopLinks, footerSupportLinks } from "./constant";

// Icons
import { CiShop, CiLocationOn, CiMail, CiPhone } from "react-icons/ci";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaPaperPlane,
} from "react-icons/fa";

export default function Footer() {
  const {
    footerWrapper,
    container,
    topSection,
    row,
    col,
    brandInfo,
    shopIconWrapper,
    contactInfo,
    linkList,
    newsletterSection,
    inputGroup,
    socialGroup,
    bottomSection,
    paymentImg,
    copyright,
  } = styles;

  return (
    <footer className={footerWrapper}>
      <div className={container}>
        {/* --- PHẦN TRÊN: GRID 4 CỘT --- */}
        <div className={topSection}>
          <div className={row}>
            {/* CỘT 1: THƯƠNG HIỆU & LIÊN HỆ */}
            <div className={col}>
              <div className={brandInfo}>
                <img
                  src={logo}
                  alt="Logo"
                  style={{ width: "140px", marginBottom: "15px" }}
                />
                <div className={shopIconWrapper}>
                  <CiShop size={24} />
                  <span>Premium Store</span>
                </div>
                <p>
                  Nâng tầm phong cách của bạn với những bộ sưu tập thời thượng
                  nhất.
                </p>
              </div>

              <div className={contactInfo}>
                <p>
                  <CiLocationOn /> 123 Nguyen Van Linh, Da Nang
                </p>
                <p>
                  <CiMail /> support@haoquang.com
                </p>
                <p>
                  <CiPhone /> +84 905 123 456
                </p>
              </div>
            </div>

            {/* CỘT 2: CỬA HÀNG (SHOPPING) */}
            <div className={col}>
              <h3>Shopping</h3>
              <div className={linkList}>
                {footerShopLinks.map((item, index) => (
                  <a key={index} href={item.href}>
                    {item.content}
                  </a>
                ))}
              </div>
            </div>

            {/* CỘT 3: HỖ TRỢ (SUPPORT) */}
            <div className={col}>
              <h3>Customer Care</h3>
              <div className={linkList}>
                {footerSupportLinks.map((item, index) => (
                  <a key={index} href={item.href}>
                    {item.content}
                  </a>
                ))}
              </div>
            </div>

            {/* CỘT 4: NEWSLETTER & SOCIAL */}
            <div className={col}>
              <div className={newsletterSection}>
                <h3>Stay In The Loop</h3>
                <p>Nhận ngay mã giảm giá 10% cho đơn hàng đầu tiên.</p>

                {/* Form nhập email hiện đại */}
                <form className={inputGroup}>
                  <input type="email" placeholder="Enter your email..." />
                  <button type="button">
                    <FaPaperPlane />
                  </button>
                </form>
              </div>

              <div className={socialGroup}>
                <h3>Follow Us</h3>
                <div className={styles.icons}>
                  <a href="#">
                    <FaFacebookF />
                  </a>
                  <a href="#">
                    <FaInstagram />
                  </a>
                  <a href="#">
                    <FaTwitter />
                  </a>
                  <a href="#">
                    <FaYoutube />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* --- PHẦN DƯỚI: PAYMENT & COPYRIGHT --- */}
        <div className={bottomSection}>
          <div className={paymentImg}>
            <span>Secured Payment:</span>
            <img src={payment} alt="Payment Methods" />
          </div>
          <div className={copyright}>
            <p>
              Copyright © 2025 <strong>NGUYEN HAO QUANG</strong>. All Rights
              Reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
