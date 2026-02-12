import React, { useEffect, useState, useContext } from "react";
import axiosClient from "@/apis/axiosClient";
import { toast } from "react-toastify";
import styles from "./styles.module.scss";
import {
  FaUserShield,
  FaPlus,
  FaLock,
  FaUnlock,
  FaTimes,
  FaTrash,
  FaEdit,
  FaSearch,
} from "react-icons/fa";
import Loading from "@/components/Loading/Loading";
import TableLoading from "@/components/TableLoading/TableLoading";
import Button from "@/components/Button/Button";
import { StoreContext } from "@/contexts/StoreProvider";
import { useNavigate } from "react-router-dom"; // Import useNavigate

const AdminManager = () => {
  const { userInfo } = useContext(StoreContext);
  const navigate = useNavigate(); // Hook chuyển trang

  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tableLoading, setTableLoading] = useState(false);

  // Pagination & Filters
  const [page, setPage] = useState(1);
  const [totalPage, setTotalPage] = useState(0);
  const [filters, setFilters] = useState({
    search: "",
    role: "all",
    status: "all",
  });
  const [debouncedSearch, setDebouncedSearch] = useState("");

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [processingId, setProcessingId] = useState(null);
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    role: "admin",
  });
  const [errors, setErrors] = useState({});

  // --- CHECK QUYỀN TRƯỚC KHI RENDER ---
  useEffect(() => {
    // Nếu userInfo đã load xong mà role không phải super_admin -> Đá về Dashboard
    if (userInfo && userInfo.role !== "super_admin") {
      toast.error("Bạn không có quyền truy cập trang này!");
      navigate("/admin/dashboard");
    }
  }, [userInfo, navigate]);

  // Nếu không phải super_admin, không render gì cả (tránh nháy giao diện)
  if (userInfo?.role !== "super_admin") return null;

  // --- LOGIC GỌI API (Chỉ chạy khi đã qua bước check quyền) ---

  // 1. Debounce Search
  useEffect(() => {
    const timer = setTimeout(() => {
      setPage(1);
      setDebouncedSearch(filters.search);
    }, 500);
    return () => clearTimeout(timer);
  }, [filters.search]);

  // 2. Fetch Admins
  const fetchAdmins = async (isFirstLoad = false) => {
    if (isFirstLoad) setLoading(true);
    else setTableLoading(true);

    try {
      const queryParams = new URLSearchParams({
        page: page,
        limit: 10,
        ...(debouncedSearch && { search: debouncedSearch }),
        ...(filters.role !== "all" && { role: filters.role }),
        ...(filters.status !== "all" && { status: filters.status }),
      });

      const res = await axiosClient.get(
        `/admin/managers?${queryParams.toString()}`
      );
      if (res && res.data) {
        setAdmins(res.data.contents || []);
        setTotalPage(Math.ceil((res.data.total || 0) / 10));
      }
    } catch (error) {
      // Nếu API trả về 403 (Do middleware chặn), cũng đá về dashboard
      if (error.response && error.response.status === 403) {
        toast.error("Truy cập bị từ chối.");
        navigate("/admin/dashboard");
      } else {
        toast.error("Lỗi tải danh sách.");
      }
    } finally {
      setLoading(false);
      setTimeout(() => setTableLoading(false), 300);
    }
  };

  useEffect(() => {
    setPage(1);
  }, [filters.role, filters.status]);
  useEffect(() => {
    fetchAdmins(admins.length === 0);
  }, [page, debouncedSearch, filters.role, filters.status]);

  // --- HANDLERS (Giữ nguyên logic cũ) ---
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };
  const handleInputChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
    if (errors[field]) setErrors({ ...errors, [field]: "" });
  };
  const openCreateModal = () => {
    setIsEditMode(false);
    setFormData({ username: "", password: "", role: "admin" });
    setErrors({});
    setShowModal(true);
  };
  const openEditModal = (admin) => {
    setIsEditMode(true);
    setEditingId(admin._id);
    setFormData({ username: admin.username, password: "", role: admin.role });
    setErrors({});
    setShowModal(true);
  };
  const handleCloseModal = () => {
    setShowModal(false);
    setFormData({ username: "", password: "", role: "admin" });
    setErrors({});
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!formData.username) newErrors.username = "Vui lòng nhập tên đăng nhập";
    if (isEditMode) {
      if (formData.password && formData.password.length < 6)
        newErrors.password = "Mật khẩu mới phải >= 6 ký tự";
    } else {
      if (!formData.password) newErrors.password = "Vui lòng nhập mật khẩu";
      else if (formData.password.length < 6)
        newErrors.password = "Mật khẩu phải >= 6 ký tự";
    }
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      if (isEditMode) {
        const updateData = { ...formData };
        if (!updateData.password) delete updateData.password;
        await axiosClient.put(`/admin/managers/${editingId}`, updateData);
        toast.success("Cập nhật thành công!");
      } else {
        await axiosClient.post("/admin/managers", formData);
        toast.success("Tạo tài khoản thành công!");
      }
      handleCloseModal();
      fetchAdmins();
    } catch (error) {
      toast.error(error.response?.data?.message || "Thao tác thất bại");
    }
  };

  const handleToggleBlock = async (adminId, currentStatus) => {
    if (adminId === userInfo.id)
      return toast.error("Không thể tự khóa chính mình!");
    const action = currentStatus ? "MỞ KHÓA" : "KHÓA";
    if (!window.confirm(`Bạn chắc chắn muốn ${action} tài khoản này?`)) return;
    setProcessingId(adminId);
    try {
      await axiosClient.put(`/admin/managers/block/${adminId}`);
      toast.success(`Đã ${action.toLowerCase()} thành công!`);
      setAdmins((prev) =>
        prev.map((ad) =>
          ad._id === adminId ? { ...ad, isBlocked: !ad.isBlocked } : ad
        )
      );
    } catch {
      toast.error("Lỗi cập nhật trạng thái");
    } finally {
      setProcessingId(null);
    }
  };

  const handleDelete = async (adminId) => {
    if (adminId === userInfo.id)
      return toast.error("Không thể tự xóa chính mình!");
    if (!window.confirm("Bạn có chắc chắn muốn xóa vĩnh viễn tài khoản này?"))
      return;
    try {
      await axiosClient.delete(`/admin/managers/${adminId}`);
      toast.success("Đã xóa thành công!");
      fetchAdmins();
    } catch (error) {
      toast.error(error.response?.data?.message || "Lỗi khi xóa");
    }
  };

  if (loading)
    return (
      <div className={styles.loadingWrapper}>
        <Loading />
      </div>
    );

  return (
    <div className={styles.container}>
      <div className={styles.headerAction}>
        <h3>Đội ngũ quản trị</h3>
        <Button
          content={
            <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <FaPlus /> Thêm quản lý
            </div>
          }
          onClick={openCreateModal}
        />
      </div>

      <div className={styles.toolbar}>
        <div className={styles.searchBox}>
          <FaSearch className={styles.searchIcon} />
          <input
            type="text"
            placeholder="Tìm tên đăng nhập..."
            name="search"
            value={filters.search}
            onChange={handleFilterChange}
          />
          {filters.search && (
            <FaTimes
              className={styles.clearIcon}
              onClick={() => setFilters({ ...filters, search: "" })}
            />
          )}
        </div>
        <div className={styles.filtersGroup}>
          <div className={styles.selectWrapper}>
            <select
              name="role"
              value={filters.role}
              onChange={handleFilterChange}
            >
              <option value="all">Tất cả vai trò</option>
              <option value="admin">Admin</option>
              <option value="super_admin">Super Admin</option>
            </select>
          </div>
          <div className={styles.selectWrapper}>
            <select
              name="status"
              value={filters.status}
              onChange={handleFilterChange}
            >
              <option value="all">Tất cả trạng thái</option>
              <option value="active">Hoạt động</option>
              <option value="blocked">Đã khóa</option>
            </select>
          </div>
        </div>
      </div>

      <div className={styles.tableContainer}>
        {tableLoading && (
          <div className={styles.loadingOverlay}>
            <TableLoading />
          </div>
        )}
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Tài khoản</th>
                <th>Vai trò</th>
                <th>Ngày tạo</th>
                <th>Trạng thái</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {!tableLoading && admins.length === 0 ? (
                <tr>
                  <td colSpan="5" className={styles.emptyMsg}>
                    Không tìm thấy quản trị viên nào
                  </td>
                </tr>
              ) : (
                admins.map((admin) => (
                  <tr key={admin._id}>
                    <td style={{ fontWeight: "bold" }}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                        }}
                      >
                        <div className={styles.avatarPlaceholder}>
                          <FaUserShield size={16} color="#fff" />
                        </div>
                        {admin.username}
                        {admin._id === userInfo.id && (
                          <span className={styles.meTag}>(Tôi)</span>
                        )}
                      </div>
                    </td>
                    <td>
                      <span
                        className={`${styles.roleBadge} ${styles[admin.role]}`}
                      >
                        {admin.role === "super_admin" ? "Super Admin" : "Admin"}
                      </span>
                    </td>
                    <td>
                      {new Date(admin.createdAt).toLocaleDateString("vi-VN")}
                    </td>
                    <td>
                      <span
                        className={`${styles.statusBadge} ${
                          admin.isBlocked ? styles.blocked : styles.active
                        }`}
                      >
                        {admin.isBlocked ? "Đang khóa" : "Hoạt động"}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: "flex", gap: 5 }}>
                        {/* Chỉ hiện nút hành động nếu KHÔNG PHẢI là chính mình */}
                        {admin._id !== userInfo.id && (
                          <>
                            <button
                              className={`${styles.actionBtn} ${
                                admin.isBlocked ? styles.unlock : styles.lock
                              }`}
                              onClick={() =>
                                handleToggleBlock(admin._id, admin.isBlocked)
                              }
                              disabled={processingId === admin._id}
                              title={admin.isBlocked ? "Mở khóa" : "Khóa"}
                            >
                              {admin.isBlocked ? <FaUnlock /> : <FaLock />}
                            </button>
                            <button
                              className={`${styles.actionBtn} ${styles.edit}`}
                              onClick={() => openEditModal(admin)}
                              title="Sửa"
                            >
                              <FaEdit />
                            </button>
                            <button
                              className={`${styles.actionBtn} ${styles.delete}`}
                              onClick={() => handleDelete(admin._id)}
                              title="Xóa"
                            >
                              <FaTrash />
                            </button>
                          </>
                        )}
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
            {"<"}
          </button>
          {Array.from({ length: totalPage }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              className={`${styles.pageBtn} ${page === n ? styles.active : ""}`}
              onClick={() => setPage(n)}
            >
              {n}
            </button>
          ))}
          <button
            className={styles.pageBtn}
            disabled={page === totalPage}
            onClick={() => setPage((p) => p + 1)}
          >
            {">"}
          </button>
        </div>
      )}

      {showModal && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <div className={styles.modalHeader}>
              <h4>
                {isEditMode ? "Cập nhật tài khoản" : "Tạo tài khoản quản lý"}
              </h4>
              <FaTimes
                className={styles.closeIcon}
                onClick={handleCloseModal}
              />
            </div>
            <form onSubmit={handleSubmit}>
              <div className={styles.formBody}>
                <div className={styles.formGroup}>
                  <label>Tên đăng nhập / Email</label>
                  <input
                    type="text"
                    value={formData.username}
                    onChange={(e) =>
                      handleInputChange("username", e.target.value)
                    }
                    placeholder="Ví dụ: manager@store.com"
                    required
                    disabled={isEditMode}
                  />
                  {errors.username && (
                    <span className={styles.errorMsg}>{errors.username}</span>
                  )}
                </div>
                <div className={styles.formGroup}>
                  <label>
                    Mật khẩu{" "}
                    {isEditMode && <small>(Để trống nếu không đổi)</small>}
                  </label>
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) =>
                      handleInputChange("password", e.target.value)
                    }
                    placeholder={
                      isEditMode ? "Nhập mật khẩu mới..." : "Nhập mật khẩu..."
                    }
                    style={errors.password ? { border: "1px solid red" } : {}}
                  />
                  {errors.password && (
                    <span className={styles.errorMsg}>{errors.password}</span>
                  )}
                </div>
                <div className={styles.formGroup}>
                  <label>Quyền hạn</label>
                  <select
                    value={formData.role}
                    onChange={(e) =>
                      setFormData({ ...formData, role: e.target.value })
                    }
                  >
                    <option value="admin">Quản lý (Admin)</option>
                    <option value="super_admin">
                      Quản trị cấp cao (Super Admin)
                    </option>
                  </select>
                </div>
              </div>
              <div className={styles.modalActions}>
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className={styles.btnCancel}
                >
                  Hủy bỏ
                </button>
                <button type="submit" className={styles.btnSubmit}>
                  {isEditMode ? "Cập nhật" : "Xác nhận tạo"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminManager;
