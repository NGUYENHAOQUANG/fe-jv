import React, { useEffect, useState } from "react";
import axiosClient from "@/apis/axiosClient";
import { toast } from "react-toastify";
import styles from "./styles.module.scss";
import TableLoading from "@/components/TableLoading/TableLoading";
import { formatCurrency } from "@/utils/helper"; // Import formatCurrency
import {
  FaClock,
  FaSpinner,
  FaShippingFast,
  FaCheckCircle,
  FaTimesCircle,
  FaEye,
  FaTimes,
  FaSearch,
  FaFilter,
  FaChevronLeft,
  FaChevronRight,
  FaCalendarAlt,
} from "react-icons/fa";

const FALLBACK_IMAGE = "https://via.placeholder.com/150?text=No+Image";

const OrderManager = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  // Pagination
  const [page, setPage] = useState(1);
  const [totalPage, setTotalPage] = useState(0);

  // Filter State
  const [filters, setFilters] = useState({
    search: "",
    status: "all",
    paymentStatus: "all",
    startDate: "",
    endDate: "",
  });
  const [debouncedSearch, setDebouncedSearch] = useState("");

  // Debounce Search
  useEffect(() => {
    const timer = setTimeout(() => {
      setPage(1);
      setDebouncedSearch(filters.search);
    }, 500);
    return () => clearTimeout(timer);
  }, [filters.search]);

  // Fetch Orders
  const fetchOrders = async () => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams({
        page: page,
        limit: 10,
        ...(debouncedSearch && { search: debouncedSearch }),
        ...(filters.status !== "all" && { status: filters.status }),
        ...(filters.paymentStatus !== "all" && {
          paymentStatus: filters.paymentStatus,
        }),
        ...(filters.startDate && { startDate: filters.startDate }),
        ...(filters.endDate && { endDate: filters.endDate }),
      });

      const res = await axiosClient.get(
        `/admin/orders?${queryParams.toString()}`,
      );

      if (res && res.data) {
        setOrders(res.data.contents || []);
        setTotalPage(Math.ceil((res.data.total || 0) / 10));
      }
    } catch (error) {
      if (error.response && error.response.status === 404) {
        setOrders([]);
        setTotalPage(0);
      } else {
        toast.error("Lỗi tải danh sách đơn hàng");
      }
    } finally {
      setTimeout(() => setLoading(false), 300);
    }
  };

  useEffect(() => {
    setPage(1);
  }, [
    filters.status,
    filters.paymentStatus,
    filters.startDate,
    filters.endDate,
  ]);

  useEffect(() => {
    fetchOrders();
  }, [
    page,
    debouncedSearch,
    filters.status,
    filters.paymentStatus,
    filters.startDate,
    filters.endDate,
  ]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      await axiosClient.put(`/admin/orders/${orderId}`, {
        deliveryStatus: newStatus,
      });
      toast.success("Cập nhật trạng thái thành công");
      setOrders((prev) =>
        prev.map((o) =>
          o._id === orderId ? { ...o, deliveryStatus: newStatus } : o,
        ),
      );
      if (selectedOrder && selectedOrder._id === orderId) {
        setSelectedOrder((prev) => ({ ...prev, deliveryStatus: newStatus }));
      }
    } catch (e) {
      toast.error("Lỗi cập nhật");
    }
  };

  const getProductImage = (item) => {
    if (item.productId && typeof item.productId === "object") {
      if (item.productId.images && item.productId.images.length > 0)
        return item.productId.images[0];
      if (item.productId.image) return item.productId.image;
    }
    if (item.image) return item.image;
    if (item.images && item.images.length > 0) return item.images[0];
    return FALLBACK_IMAGE;
  };

  const renderStatusBadge = (status) => {
    switch (status) {
      case "pending":
        return (
          <span className={`${styles.badge} ${styles.pending}`}>
            <FaClock /> Chờ xử lý
          </span>
        );
      case "processing":
        return (
          <span className={`${styles.badge} ${styles.processing}`}>
            <FaSpinner className={styles.spin} /> Đang xử lý
          </span>
        );
      case "shipped":
        return (
          <span className={`${styles.badge} ${styles.shipped}`}>
            <FaShippingFast /> Đang giao
          </span>
        );
      case "delivered":
        return (
          <span className={`${styles.badge} ${styles.delivered}`}>
            <FaCheckCircle /> Hoàn thành
          </span>
        );
      case "cancelled":
        return (
          <span className={`${styles.badge} ${styles.cancelled}`}>
            <FaTimesCircle /> Đã hủy
          </span>
        );
      default:
        return <span className={styles.badge}>{status}</span>;
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.headerAction}>
        <h3>Quản lý Đơn hàng</h3>
      </div>

      <div className={styles.toolbarContainer}>
        <div className={styles.searchBox}>
          <FaSearch className={styles.icon} />
          <input
            type="text"
            placeholder="Tìm Mã đơn, Tên, SĐT..."
            name="search"
            value={filters.search}
            onChange={handleFilterChange}
          />
          {filters.search && (
            <FaTimes
              className={styles.clear}
              onClick={() => setFilters({ ...filters, search: "" })}
            />
          )}
        </div>
        <div className={styles.filtersGroup}>
          <div className={styles.selectWrapper}>
            <select
              name="status"
              value={filters.status}
              onChange={handleFilterChange}
            >
              <option value="all">Tất cả trạng thái</option>
              <option value="pending">Chờ xử lý</option>
              <option value="processing">Đang xử lý</option>
              <option value="shipped">Đang giao</option>
              <option value="delivered">Hoàn thành</option>
              <option value="cancelled">Đã hủy</option>
            </select>
          </div>
          <div className={styles.selectWrapper}>
            <select
              name="paymentStatus"
              value={filters.paymentStatus}
              onChange={handleFilterChange}
            >
              <option value="all">Tất cả thanh toán</option>
              <option value="paid">Đã thanh toán</option>
              <option value="pending">Chưa thanh toán</option>
              <option value="failed">Thất bại</option>
            </select>
          </div>
          <div className={styles.dateWrapper}>
            <FaCalendarAlt className={styles.calIcon} />
            <input
              type="date"
              name="startDate"
              value={filters.startDate}
              onChange={handleFilterChange}
              title="Từ ngày"
            />
            <span className={styles.sep}>-</span>
            <input
              type="date"
              name="endDate"
              value={filters.endDate}
              onChange={handleFilterChange}
              title="Đến ngày"
            />
          </div>
        </div>
      </div>

      <div className={styles.tableContainer}>
        {loading && (
          <div className={styles.loadingOverlay}>
            <TableLoading />
          </div>
        )}

        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Mã đơn</th>
                <th>Khách hàng</th>
                <th>Ngày đặt</th>
                <th>Tổng tiền</th>
                <th>Thanh toán</th>
                <th>Trạng thái</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {!loading && orders.length === 0 ? (
                <tr>
                  <td colSpan="7" className={styles.emptyMsg}>
                    Không tìm thấy đơn hàng phù hợp
                  </td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr key={order._id}>
                    <td className={styles.orderId}>
                      #{order._id.slice(-6).toUpperCase()}
                    </td>
                    <td>
                      <div className={styles.customerInfo}>
                        <span className={styles.name}>
                          {order.firstName} {order.lastName}
                        </span>
                        <span className={styles.phone}>{order.phone}</span>
                      </div>
                    </td>
                    <td>
                      {new Date(order.createdAt).toLocaleDateString("vi-VN")}
                    </td>
                    <td className={styles.amount}>
                      {/* Format tiền */}
                      {formatCurrency(order.totalAmount)}
                    </td>
                    <td>
                      <div className={styles.paymentInfo}>
                        <span className={styles.method}>
                          {order.paymentMethods}
                        </span>
                        <span
                          className={`${styles.payStatus} ${
                            order.paymentStatus === "paid"
                              ? styles.paid
                              : styles.unpaid
                          }`}
                        >
                          {order.paymentStatus === "paid"
                            ? "Đã thanh toán"
                            : "Chưa thanh toán"}
                        </span>
                      </div>
                    </td>
                    <td>{renderStatusBadge(order.deliveryStatus)}</td>
                    <td>
                      <div className={styles.actions}>
                        <select
                          className={styles.statusSelect}
                          value={order.deliveryStatus}
                          onChange={(e) =>
                            handleUpdateStatus(order._id, e.target.value)
                          }
                          onClick={(e) => e.stopPropagation()}
                        >
                          <option value="pending">Pending</option>
                          <option value="processing">Processing</option>
                          <option value="shipped">Shipped</option>
                          <option value="delivered">Delivered</option>
                          <option value="cancelled">Cancelled</option>
                        </select>

                        <button
                          className={styles.btnView}
                          onClick={() => setSelectedOrder(order)}
                          title="Xem chi tiết"
                        >
                          <FaEye />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {totalPage > 1 && (
        <div className={styles.pagination}>
          <button
            className={styles.pageBtn}
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
          >
            <FaChevronLeft />
          </button>
          {Array.from({ length: totalPage }, (_, i) => i + 1).map((pageNum) => (
            <button
              key={pageNum}
              className={`${styles.pageBtn} ${
                page === pageNum ? styles.active : ""
              }`}
              onClick={() => setPage(pageNum)}
            >
              {pageNum}
            </button>
          ))}
          <button
            className={styles.pageBtn}
            disabled={page === totalPage}
            onClick={() => setPage((p) => p + 1)}
          >
            <FaChevronRight />
          </button>
        </div>
      )}

      {selectedOrder && (
        <div
          className={styles.modalOverlay}
          onClick={() => setSelectedOrder(null)}
        >
          <div
            className={styles.modalContent}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.modalHeader}>
              <h4>ĐƠN HÀNG #{selectedOrder._id.slice(-6).toUpperCase()}</h4>
              <FaTimes
                className={styles.closeIcon}
                onClick={() => setSelectedOrder(null)}
              />
            </div>

            <div className={styles.modalBody}>
              <div className={styles.infoGrid}>
                <div className={styles.infoBox}>
                  <h5>THÔNG TIN KHÁCH HÀNG</h5>
                  <p>
                    <strong>Họ tên:</strong> {selectedOrder.firstName}{" "}
                    {selectedOrder.lastName}
                  </p>
                  <p>
                    <strong>SĐT:</strong> {selectedOrder.phone}
                  </p>
                  <p>
                    <strong>Email:</strong> {selectedOrder.email || "---"}
                  </p>
                  {selectedOrder.companyName && (
                    <p>
                      <strong>Công ty:</strong> {selectedOrder.companyName}
                    </p>
                  )}
                  <p>
                    <strong>Địa chỉ:</strong> {selectedOrder.street},{" "}
                    {selectedOrder.apartment
                      ? selectedOrder.apartment + ", "
                      : ""}
                    {selectedOrder.state}, {selectedOrder.cities},{" "}
                    {selectedOrder.country}
                  </p>
                </div>
                <div className={styles.infoBox}>
                  <h5>THÔNG TIN ĐƠN HÀNG</h5>
                  <p>
                    <strong>Ngày đặt:</strong>{" "}
                    {new Date(selectedOrder.createdAt).toLocaleString("vi-VN")}
                  </p>
                  <p>
                    <strong>Thanh toán:</strong>{" "}
                    <span style={{ textTransform: "uppercase" }}>
                      {selectedOrder.paymentMethods}
                    </span>
                  </p>
                  <div style={{ marginTop: 5 }}>
                    {renderStatusBadge(selectedOrder.deliveryStatus)}
                  </div>
                  <p
                    style={{
                      marginTop: 10,
                      background: "#f8f9fa",
                      padding: "8px",
                      borderRadius: "4px",
                      border: "1px dashed #ddd",
                    }}
                  >
                    <strong>Ghi chú:</strong>
                    <br />
                    <span style={{ fontStyle: "italic", color: "#555" }}>
                      {selectedOrder.note ||
                        selectedOrder.notes ||
                        "Không có ghi chú"}
                    </span>
                  </p>
                </div>
              </div>
              <h5 className={styles.productsTitle}>SẢN PHẨM ĐÃ MUA</h5>
              <div className={styles.productsList}>
                {selectedOrder.items &&
                  selectedOrder.items.map((item, index) => {
                    const productName =
                      item.name ||
                      (item.productId && item.productId.name) ||
                      "Sản phẩm";
                    return (
                      <div key={index} className={styles.productItem}>
                        <div className={styles.imgWrapper}>
                          <img
                            src={getProductImage(item)}
                            alt={productName}
                            onError={(e) => {
                              e.target.src = FALLBACK_IMAGE;
                            }}
                          />
                        </div>
                        <div className={styles.prodInfo}>
                          <span className={styles.prodName}>{productName}</span>
                          <span className={styles.prodVariant}>
                            {item.color ? `Màu: ${item.color}` : ""}{" "}
                            {item.size ? `Size: ${item.size}` : ""}
                          </span>
                        </div>
                        <div className={styles.prodQty}>x{item.quantity}</div>
                        <div className={styles.prodPrice}>
                          {/* Format tiền */}
                          {formatCurrency(item.price)}
                        </div>
                      </div>
                    );
                  })}
              </div>
              <div className={styles.totalSection}>
                <span className={styles.label}>TỔNG CỘNG</span>
                <span className={styles.totalPrice}>
                  {/* Format tiền */}
                  {formatCurrency(selectedOrder.totalAmount)}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderManager;
