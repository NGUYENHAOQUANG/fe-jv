import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { IoIosClose, IoMdRefresh } from "react-icons/io";
import styles from "./styles.module.scss";
import { getOrdersByUser, deleteOrder, updateOrder } from "@apis/orderService";
import Loading from "../../../../components/Loading/Loading";
import { formatCurrency } from "@/utils/helper"; // Import hàm format tiền

function OrderDetailList() {
  const [orders, setOrders] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isClosing, setIsClosing] = useState(false);
  const [loadingOrderId, setLoadingOrderId] = useState(null);

  // State cho chỉnh sửa
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({});
  const [isSaving, setIsSaving] = useState(false);

  const handleGetOrder = async () => {
    try {
      const res = await getOrdersByUser();
      setOrders(res.data.data);
    } catch (error) {
      console.error("Error getting orders:", error);
    }
  };

  const handleDeleteOrder = async (orderId) => {
    setLoadingOrderId(orderId);
    try {
      await deleteOrder(orderId);
      await handleGetOrder();
      toast.success("Xóa đơn hàng thành công");
    } catch (error) {
      toast.error("Xóa đơn hàng thất bại");
    } finally {
      setLoadingOrderId(null);
    }
  };

  useEffect(() => {
    handleGetOrder();
  }, []);

  const handleViewDetails = (orderId) => {
    const orderToShow = orders.find((order) => order._id === orderId);
    document.body.style.overflow = "hidden";
    if (orderToShow) {
      setSelectedOrder(orderToShow);
      setEditForm({
        firstName: orderToShow.firstName,
        lastName: orderToShow.lastName,
        phone: orderToShow.phone,
        email: orderToShow.email,
        street: orderToShow.street,
        apartment: orderToShow.apartment || "",
        cities: orderToShow.cities,
        state: orderToShow.state,
        country: orderToShow.country,
      });
      setIsEditing(false);
      setIsModalOpen(true);
    }
  };

  const handleCloseModal = () => {
    setIsClosing(true);
    document.body.style.overflow = "unset";
    setTimeout(() => {
      setIsModalOpen(false);
      setSelectedOrder(null);
      setIsClosing(false);
      setIsEditing(false);
    }, 300);
  };

  const handleSaveEdit = async () => {
    if (!selectedOrder || selectedOrder.deliveryStatus !== "pending") return;

    setIsSaving(true);
    try {
      const updatedData = { ...editForm };
      await updateOrder(selectedOrder._id, updatedData);
      toast.success("Cập nhật thông tin thành công!");

      await handleGetOrder();
      setSelectedOrder((prev) => ({ ...prev, ...updatedData }));
      setIsEditing(false);
    } catch (error) {
      toast.error("Cập nhật thất bại. Vui lòng thử lại.");
    } finally {
      setIsSaving(false);
    }
  };

  // --- HÀM MỚI: Format trạng thái GIAO HÀNG ---
  const formatDeliveryStatus = (status) => {
    const map = {
      pending: "Đang chờ xử lý",
      processing: "Đang chuẩn bị hàng",
      shipped: "Đang giao hàng",
      delivered: "Giao hàng thành công",
      cancelled: "Đã hủy đơn",
    };
    return map[status] || status;
  };

  // --- HÀM MỚI: Format trạng thái THANH TOÁN ---
  const formatPaymentStatus = (status) => {
    const map = {
      pending: "Chưa thanh toán",
      paid: "Đã thanh toán",
      completed: "Đã thanh toán",
      failed: "Thanh toán thất bại",
      cancelled: "Đã hủy",
    };
    return map[status] || status;
  };

  const formatDate = (dateString) => {
    return new Date(dateString)
      .toLocaleString("en-GB", {
        year: "numeric",
        month: "short",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      })
      .replace(",", "")
      .replace(/(\d{2}) (\w{3}) (\d{4})/, "$1-$2-$3");
  };

  if (orders.length === 0) {
    return (
      <div className={styles.container}>
        <h2>Đơn Hàng Của Bạn</h2>
        <p>Bạn chưa có đơn hàng nào.</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <h2 style={{ marginBottom: 0 }}>Đơn Hàng Của Bạn</h2>
        <button
          onClick={() => {
            handleGetOrder();
            toast.info("Đã cập nhật trạng thái mới nhất");
          }}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "5px",
            padding: "8px 12px",
            border: "1px solid #ddd",
            borderRadius: "4px",
            background: "white",
            cursor: "pointer",
          }}
        >
          <IoMdRefresh size={18} /> Làm mới
        </button>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.orderTable}>
          <thead>
            <tr>
              <th>Ngày Đặt</th>
              <th>Người Nhận</th>
              <th>Số Điện Thoại</th>
              <th>Trạng Thái</th>
              <th>Chi Tiết</th>
              <th>Hành Động</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id}>
                <td data-label="Ngày Đặt">{formatDate(order.createdAt)}</td>
                <td data-label="Người Nhận">
                  {`${order.firstName} ${order.lastName}`}
                </td>
                <td data-label="Số Điện Thoại">{order.phone}</td>
                <td data-label="Trạng Thái">
                  <span
                    className={`${styles.status} ${
                      styles[order.deliveryStatus]
                    }`}
                  >
                    {formatDeliveryStatus(order.deliveryStatus)}
                  </span>
                </td>
                <td data-label="Chi Tiết">
                  <span
                    className={styles.detailsLink}
                    onClick={() => handleViewDetails(order._id)}
                  >
                    Chi tiết
                  </span>
                </td>
                <td data-label="Hành Động">
                  <button
                    style={{ minWidth: "100px" }}
                    onClick={() => handleDeleteOrder(order._id)}
                    className={styles.cancelButton}
                    disabled={
                      order.deliveryStatus !== "pending" ||
                      loadingOrderId === order._id
                    }
                  >
                    {loadingOrderId === order._id ? (
                      <Loading />
                    ) : (
                      "Hủy đơn hàng"
                    )}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL */}
      {isModalOpen && selectedOrder && (
        <div className={styles.modalOverlay} onClick={handleCloseModal}>
          <div
            className={`${styles.modalContent} ${
              isClosing ? styles.fadeOut : styles.fadeIn
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.modalHeader}>
              <h3>Chi Tiết Đơn Hàng</h3>
              <button className={styles.closeButton} onClick={handleCloseModal}>
                <IoIosClose size={30} />
              </button>
            </div>

            <div className={styles.modalBody}>
              <div className={styles.detailSection}>
                <p>
                  <strong>Mã Đơn Hàng:</strong> {selectedOrder._id}
                </p>
                <p>
                  <strong>Ngày Đặt:</strong>{" "}
                  {formatDate(selectedOrder.createdAt)}
                </p>
                <p>
                  <strong>Trạng Thái:</strong>{" "}
                  {formatDeliveryStatus(selectedOrder.deliveryStatus)}
                </p>
              </div>

              <div className={styles.detailSection}>
                <div className={styles.sectionHeader}>
                  <h4>Thông Tin Người Nhận</h4>
                  {selectedOrder.deliveryStatus === "pending" && !isEditing && (
                    <button
                      className={styles.editButton}
                      onClick={() => setIsEditing(true)}
                    >
                      Chỉnh sửa
                    </button>
                  )}
                </div>

                {isEditing ? (
                  <div className={styles.editForm}>
                    <div className={styles.formRow}>
                      <div className={styles.formGroup}>
                        <label>Họ</label>
                        <input
                          type="text"
                          className={styles.editInput}
                          value={editForm.firstName}
                          onChange={(e) =>
                            setEditForm({
                              ...editForm,
                              firstName: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div className={styles.formGroup}>
                        <label>Tên</label>
                        <input
                          type="text"
                          className={styles.editInput}
                          value={editForm.lastName}
                          onChange={(e) =>
                            setEditForm({
                              ...editForm,
                              lastName: e.target.value,
                            })
                          }
                        />
                      </div>
                    </div>

                    <div className={styles.formGroup}>
                      <label>Số Điện Thoại</label>
                      <input
                        type="text"
                        className={styles.editInput}
                        value={editForm.phone}
                        onChange={(e) =>
                          setEditForm({ ...editForm, phone: e.target.value })
                        }
                      />
                    </div>

                    <div className={styles.formGroup}>
                      <label>Email</label>
                      <input
                        type="email"
                        className={styles.editInput}
                        value={editForm.email}
                        onChange={(e) =>
                          setEditForm({ ...editForm, email: e.target.value })
                        }
                      />
                    </div>

                    <div className={styles.formRow}>
                      <div className={styles.formGroup}>
                        <label>Đường / Số nhà</label>
                        <input
                          type="text"
                          className={styles.editInput}
                          value={editForm.street}
                          onChange={(e) =>
                            setEditForm({ ...editForm, street: e.target.value })
                          }
                        />
                      </div>
                      <div className={styles.formGroup}>
                        <label>Căn hộ (tùy chọn)</label>
                        <input
                          type="text"
                          className={styles.editInput}
                          value={editForm.apartment}
                          onChange={(e) =>
                            setEditForm({
                              ...editForm,
                              apartment: e.target.value,
                            })
                          }
                        />
                      </div>
                    </div>

                    <div className={styles.formRow}>
                      <div className={styles.formGroup}>
                        <label>Thành phố</label>
                        <input
                          type="text"
                          className={styles.editInput}
                          value={editForm.cities}
                          onChange={(e) =>
                            setEditForm({ ...editForm, cities: e.target.value })
                          }
                        />
                      </div>
                      <div className={styles.formGroup}>
                        <label>Tỉnh / Bang</label>
                        <input
                          type="text"
                          className={styles.editInput}
                          value={editForm.state}
                          onChange={(e) =>
                            setEditForm({ ...editForm, state: e.target.value })
                          }
                        />
                      </div>
                    </div>

                    <div className={styles.formGroup}>
                      <label>Quốc gia</label>
                      <input
                        type="text"
                        className={styles.editInput}
                        value={editForm.country}
                        onChange={(e) =>
                          setEditForm({ ...editForm, country: e.target.value })
                        }
                      />
                    </div>

                    <div className={styles.editButtonContainer}>
                      <button
                        className={styles.cancelEditButton}
                        onClick={() => setIsEditing(false)}
                      >
                        Hủy
                      </button>
                      <button
                        className={styles.saveButton}
                        onClick={handleSaveEdit}
                        disabled={isSaving}
                      >
                        {isSaving ? "Đang lưu..." : "Lưu thay đổi"}
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <p>
                      <strong>Họ Tên:</strong> {selectedOrder.firstName}{" "}
                      {selectedOrder.lastName}
                    </p>
                    <p>
                      <strong>Số Điện Thoại:</strong> {selectedOrder.phone}
                    </p>
                    <p>
                      <strong>Email:</strong> {selectedOrder.email}
                    </p>
                    <p>
                      <strong>Địa Chỉ:</strong>
                      {`${selectedOrder.street}${
                        selectedOrder.apartment
                          ? `, ${selectedOrder.apartment}`
                          : ""
                      }, ${selectedOrder.cities}, ${selectedOrder.state}, ${
                        selectedOrder.country
                      }`}
                    </p>
                  </>
                )}
              </div>

              <div className={styles.detailSection}>
                <h4>Chi Tiết Sản Phẩm</h4>
                <table className={styles.itemTable}>
                  <thead>
                    <tr>
                      <th>Sản Phẩm (ID)</th>
                      <th>Số Lượng</th>
                      <th>Size</th>
                      <th>Đơn Giá</th>
                      <th>Thành Tiền</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedOrder.items.map((item, index) => (
                      <tr key={index}>
                        <td>{item.productId}</td>
                        <td>{item.quantity}</td>
                        <td>{item.size}</td>
                        {/* Format tiền */}
                        <td>{formatCurrency(item.price)}</td>
                        <td>{formatCurrency(item.price * item.quantity)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className={styles.detailSection}>
                <h4>Thanh Toán</h4>
                <p>
                  <strong>Hình Thức:</strong>{" "}
                  {selectedOrder.paymentMethods === "cod"
                    ? "Thanh toán khi nhận hàng (COD)"
                    : "Thanh toán QR"}
                </p>
                <p>
                  <strong>Trạng Thái:</strong>{" "}
                  <span
                    style={{
                      fontWeight: "bold",
                      color:
                        selectedOrder.paymentStatus === "paid" ||
                        selectedOrder.paymentStatus === "completed"
                          ? "#28a745"
                          : selectedOrder.paymentStatus === "cancelled"
                          ? "#e34444"
                          : "#ffc107",
                    }}
                  >
                    {formatPaymentStatus(selectedOrder.paymentStatus)}
                  </span>
                </p>
                <p>
                  <strong>Tổng Tiền:</strong>
                  {/* Format tiền */}
                  <span className={styles.totalAmount}>
                    {formatCurrency(selectedOrder.totalAmount)}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default OrderDetailList;
