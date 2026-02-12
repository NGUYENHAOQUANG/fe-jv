import React, { useContext, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import styles from "./styles.module.scss";
// Cập nhật import: thêm deleteOrder và toast
import { getDetailsOrder, deleteOrder } from "@/apis/orderService";
import { toast } from "react-toastify";
import PaySuccess from "../PaySuccess/PaySuccess";
import Cookies from "js-cookie";
import { SideBarContext } from "@contexts/SideBarProvider";
import { StepperContext } from "../../../../contexts/StepperProvider";

// --- (Các Icon SVG giữ nguyên) ---
const IconCopy = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
  </svg>
);
const IconDownload = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
    <polyline points="7 10 12 15 17 10"></polyline>
    <line x1="12" y1="15" x2="12" y2="3"></line>
  </svg>
);
const IconOpenApp = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6"></path>
    <polyline points="15 3 21 3 21 9"></polyline>
    <line x1="10" y1="14" x2="21" y2="3"></line>
  </svg>
);
const IconCheck = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);
const IconAlertTriangle = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="64"
    height="64"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={styles.cancelledIcon}
  >
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
    <line x1="12" y1="9" x2="12" y2="13"></line>
    <line x1="12" y1="17" x2="12.01" y2="17"></line>
  </svg>
);
// ----------------------------

const TOTAL_TIME = 480; // 8 phút = 480 giây

function QRpay() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const id = params.get("id"); // Lấy "id" (Nội dung chuyển khoản)
  const totalAmount = params.get("totalAmount"); // Lấy "totalAmount" (Số tiền)
  const { handleGetListProductCart } = useContext(SideBarContext);
  const { setCurrentStep, currentStep } = useContext(StepperContext);

  // --- State Mới ---
  const [order, setOrder] = useState(null); // Lưu trữ `createdAt`
  const [isSuccess, setIsSuccess] = useState(false);
  const [isCancelled, setIsCancelled] = useState(false); // Trạng thái đã hủy
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME); // Đồng hồ đếm ngược
  const [copied, setCopied] = useState(null);

  const QRPAY = `https://qr.sepay.vn/img?acc=VQRQAFCDK3516&bank=MBBank&amount=${totalAmount}&des=${id}`;
  const interval = useRef(null);
  const bankName = "MBBank";
  const bankAccountName = "NGUYEN HAO QUANG";
  const acc = "VQRQAFCDK3516";

  const formatCurrency = (amount) => {
    if (!amount) return "0";
    return new Intl.NumberFormat("vi-VN").format(amount);
  };

  const formattedAmount = formatCurrency(totalAmount);
  const formattedTotal = `${formatCurrency(totalAmount)} VNĐ`;

  const copyToClipboard = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopied(field);
    setTimeout(() => setCopied(null), 2000); // Reset sau 2 giây
  };

  // --- MỚI: Hàm format thời gian ---
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  // --- MỚI: useEffect để tải thông tin đơn hàng lần đầu ---
  // Lấy `createdAt` để bắt đầu đồng hồ
  useEffect(() => {
    if (!id) return;

    const fetchOrder = async () => {
      try {
        const res = await getDetailsOrder(id);
        const orderData = res.data.data;
        if (orderData.paymentStatus === "completed") {
          setIsSuccess(true);
          setCurrentStep(4);
        } else if (
          orderData.paymentStatus === "cancelled" ||
          orderData.deliveryStatus === "cancelled"
        ) {
          setIsCancelled(true);
        } else {
          // Chỉ setOrder nếu đơn hàng còn 'pending'
          setOrder(orderData);
        }
      } catch (err) {
        console.error("Failed to fetch order", err);
        toast.error("Không thể tải thông tin đơn hàng.");
      }
    };
    fetchOrder();
  }, [id, setCurrentStep]);

  // --- MỚI: useEffect cho đồng hồ đếm ngược 1 giây ---
  useEffect(() => {
    // Không chạy nếu chưa có order, hoặc đã thành công/bị hủy
    if (!order || isSuccess || isCancelled) {
      return;
    }

    // Tính thời gian kết thúc
    const endTime = new Date(order.createdAt).getTime() + TOTAL_TIME * 1000;

    const timerInterval = setInterval(async () => {
      const now = Date.now();
      const remainingSeconds = Math.max(0, Math.floor((endTime - now) / 1000));

      setTimeLeft(remainingSeconds);

      if (remainingSeconds === 0) {
        clearInterval(timerInterval);
        setIsCancelled(true); // Cập nhật UI ngay lập tức
        try {
          // Gọi API để hủy đơn hàng
          await deleteOrder(id);
          toast.error(
            "Đã hết thời gian thanh toán. Đơn hàng của bạn đã bị hủy."
          );
        } catch (err) {
          console.error("Failed to cancel order", err);
        }
      }
    }, 1000);

    return () => clearInterval(timerInterval); // Cleanup khi component unmount
  }, [order, isSuccess, isCancelled, id]);

  // --- CẬP NHẬT: Hàm polling 5 giây ---
  const handleGetDetailOder = async () => {
    if (!id) {
      return;
    }

    try {
      const res = await getDetailsOrder(id);
      const orderData = res.data.data;

      // Nếu thanh toán thành công
      if (orderData.paymentStatus === "completed") {
        handleGetListProductCart(Cookies.get("userId"));
        setIsSuccess(true);
        setCurrentStep(4);
        clearInterval(interval.current);
      }
      // Nếu đơn hàng bị hủy (do hết giờ hoặc lý do khác)
      else if (
        orderData.paymentStatus === "cancelled" ||
        orderData.deliveryStatus === "cancelled"
      ) {
        setIsCancelled(true);
        clearInterval(interval.current);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // --- CẬP NHẬT: useEffect polling ---
  // Dừng polling nếu đã thành công hoặc bị hủy
  useEffect(() => {
    if (currentStep !== 3 || !id || !totalAmount || isSuccess || isCancelled) {
      if (interval.current) clearInterval(interval.current);
      return;
    }
    interval.current = setInterval(handleGetDetailOder, 5000);
    return () => clearInterval(interval.current);
  }, [currentStep, id, totalAmount, isSuccess, isCancelled]); // Thêm dependencies

  // --- MỚI: Giao diện khi đơn hàng bị hủy ---
  if (isCancelled) {
    return (
      <div className={styles.container}>
        <div className={styles.cancelledContainer}>
          <IconAlertTriangle />
          <h2>Đơn Hàng Đã Bị Hủy</h2>
          <p>
            Đã hết thời gian thanh toán hoặc đơn hàng đã bị hủy.
            <br />
            Vui lòng tạo đơn hàng mới.
          </p>
          {/* Bạn có thể thêm nút quay về giỏ hàng ở đây */}
          {/* <button className={styles.backButton}>Quay về Giỏ Hàng</button> */}
        </div>
      </div>
    );
  }

  // --- Giao diện chính ---
  return (
    <>
      {isSuccess === true ? (
        <div>
          <div>
            <PaySuccess />
          </div>
        </div>
      ) : (
        <div className={styles.container}>
          {/* Cột bên trái: Quét Mã QR */}
          <section className={styles.qrSection}>
            <h2>Quét Mã QR Để Thanh Toán</h2>

            <div className={styles.qrCodeWrapper}>
              <div className={styles.qrFrame}>
                <div
                  className={`${styles.frameCorner} ${styles.topLeft}`}
                ></div>
                <div
                  className={`${styles.frameCorner} ${styles.topRight}`}
                ></div>
                <div
                  className={`${styles.frameCorner} ${styles.bottomLeft}`}
                ></div>
                <div
                  className={`${styles.frameCorner} ${styles.bottomRight}`}
                ></div>
              </div>
              <img
                src={QRPAY}
                alt="Mã QR Thanh Toán"
                className={styles.qrImage}
              />
            </div>

            {/* --- MỚI: Đồng hồ đếm ngược --- */}
            <div className={styles.timerContainer}>
              <p>Đơn hàng sẽ tự động hủy sau:</p>
              <div className={styles.timerText}>{formatTime(timeLeft)}</div>
              <div className={styles.progressBar}>
                <div
                  className={styles.progressFill}
                  style={{ width: `${(timeLeft / TOTAL_TIME) * 100}%` }}
                ></div>
              </div>
            </div>

            <p className={styles.qrCaption}>
              Sử dụng ứng dụng ngân hàng của bạn để quét mã QR này
            </p>

            <div className={styles.buttonGroup}>
              <button className={styles.btn}>
                <IconOpenApp />
                Mở trong Ứng dụng Ngân hàng
              </button>
              <a href={QRPAY} download="Ma-QR-Thanh-Toan.png">
                <button className={styles.btn}>
                  <IconDownload />
                  Tải mã QR
                </button>
              </a>
            </div>
          </section>

          {/* Cột bên phải: Chi Tiết Thanh Toán */}
          <section className={styles.detailsSection}>
            <h2 style={{ textAlign: "center" }}>Chi Tiết Thanh Toán</h2>

            <div className={styles.detailsCard}>
              <div className={styles.bankInfo}>
                <img
                  src="https://tailieuvanphong.com/wp-content/uploads/2024/08/logo-mb-bank-vector-3.jpg"
                  alt="MBBank Logo"
                  className={styles.bankLogo}
                />
                <div>
                  <span>{bankName}</span>
                  <small>Chuyển Khoản Ngân Hàng</small>
                </div>
              </div>

              <ul className={styles.detailsList}>
                <li className={styles.detailItem}>
                  <span>Chủ Tài Khoản</span>
                  <div className={styles.valueContainer}>
                    <strong>{bankAccountName}</strong>
                  </div>
                </li>
                <li className={styles.detailItem}>
                  <span>Số Tài Khoản</span>
                  <div className={styles.valueContainer}>
                    <strong>{acc}</strong>
                    <button
                      onClick={() => copyToClipboard(acc, "accountNumber")}
                      className={styles.copyButton}
                      title="Sao chép"
                    >
                      {copied === "accountNumber" ? (
                        <IconCheck />
                      ) : (
                        <IconCopy />
                      )}
                    </button>
                  </div>
                </li>
                <li className={styles.detailItem}>
                  <span>Số Tiền</span>
                  <div className={styles.valueContainer}>
                    <strong>{formattedAmount}</strong>
                    <button
                      onClick={() => copyToClipboard(totalAmount, "amount")}
                      className={styles.copyButton}
                      title="Sao chép"
                    >
                      {copied === "amount" ? <IconCheck /> : <IconCopy />}
                    </button>
                  </div>
                </li>
                <li className={styles.detailItem}>
                  <span>Nội Dung Chuyển Khoản</span>
                  <div className={styles.valueContainer}>
                    <strong className={styles.descriptionText}>{id}</strong>
                    <button
                      onClick={() => copyToClipboard(id, "description")}
                      className={styles.copyButton}
                      title="Sao chép"
                    >
                      {copied === "description" ? <IconCheck /> : <IconCopy />}
                    </button>
                  </div>
                </li>
              </ul>

              <div className={`${styles.detailItem} ${styles.totalAmount}`}>
                <strong>Tổng Tiền</strong>
                <div className={styles.valueContainer}>
                  <strong className={styles.totalAmountValue}>
                    {formattedTotal}
                  </strong>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}
    </>
  );
}

export default QRpay;
