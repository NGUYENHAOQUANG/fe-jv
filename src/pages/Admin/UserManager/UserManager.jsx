import React, { useEffect, useState } from "react";
import axiosClient from "@/apis/axiosClient";
import { toast } from "react-toastify";
import styles from "./styles.module.scss";
import {
  FaLock,
  FaUnlock,
  FaUserCircle,
  FaSearch,
  FaTimes,
  FaFilter,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import Loading from "@/components/Loading/Loading";
import TableLoading from "@/components/TableLoading/TableLoading";

const UserManager = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [tableLoading, setTableLoading] = useState(false);
  const [processingId, setProcessingId] = useState(null);

  // Pagination
  const [page, setPage] = useState(1);
  const [totalPage, setTotalPage] = useState(0);

  // Filters
  const [filters, setFilters] = useState({
    search: "",
    authType: "all",
    status: "all",
  });
  const [debouncedSearch, setDebouncedSearch] = useState("");

  // 1. Debounce Search
  useEffect(() => {
    const timer = setTimeout(() => {
      setPage(1); // Reset về trang 1 khi search
      setDebouncedSearch(filters.search);
    }, 500);
    return () => clearTimeout(timer);
  }, [filters.search]);

  // 2. Fetch Users
  const fetchUsers = async (isFirstLoad = false) => {
    if (isFirstLoad) setLoading(true);
    else setTableLoading(true);

    try {
      const queryParams = new URLSearchParams({
        page: page,
        limit: 10,
        ...(debouncedSearch && { search: debouncedSearch }),
        ...(filters.authType !== "all" && { authType: filters.authType }),
        ...(filters.status !== "all" && { status: filters.status }),
      });

      const res = await axiosClient.get(
        `/admin/users?${queryParams.toString()}`
      );

      // Cập nhật state từ cấu trúc trả về mới của Backend
      if (res && res.data) {
        setUsers(res.data.contents || []);
        setTotalPage(Math.ceil((res.data.total || 0) / 10));
      }
    } catch (error) {
      console.error(error);
      toast.error("Không thể tải danh sách người dùng");
    } finally {
      setLoading(false);
      setTimeout(() => setTableLoading(false), 300);
    }
  };

  // 3. Reset page khi đổi filter (trừ search)
  useEffect(() => {
    setPage(1);
  }, [filters.authType, filters.status]);

  // 4. Gọi API khi page hoặc filter thay đổi
  useEffect(() => {
    fetchUsers(users.length === 0);
  }, [page, debouncedSearch, filters.authType, filters.status]);

  // Handlers
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleToggleBlock = async (userId, currentStatus) => {
    const action = currentStatus ? "MỞ KHÓA" : "KHÓA";
    if (!window.confirm(`Bạn có chắc chắn muốn ${action} tài khoản này?`))
      return;

    setProcessingId(userId);
    try {
      await axiosClient.put(`/admin/users/block/${userId}`);
      toast.success(`Đã ${action.toLowerCase()} tài khoản thành công!`);
      setUsers((prevUsers) =>
        prevUsers.map((u) =>
          u._id === userId ? { ...u, isBlocked: !u.isBlocked } : u
        )
      );
    } catch (error) {
      toast.error("Lỗi khi cập nhật trạng thái");
    } finally {
      setProcessingId(null);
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
      <div className={styles.header}>
        <h3>Quản lý Khách hàng</h3>
      </div>

      {/* TOOLBAR */}
      <div className={styles.toolbar}>
        <div className={styles.searchBox}>
          <FaSearch className={styles.searchIcon} />
          <input
            type="text"
            placeholder="Tìm theo tên hoặc email..."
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
              name="authType"
              value={filters.authType}
              onChange={handleFilterChange}
            >
              <option value="all">Tất cả loại TK</option>
              <option value="local">Local</option>
              <option value="google">Google</option>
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

      {/* TABLE */}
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
                <th>Khách hàng</th>
                <th>Email / Username</th>
                <th>Loại tài khoản</th>
                <th>Ngày tạo</th>
                <th>Trạng thái</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {!tableLoading && users.length === 0 ? (
                <tr>
                  <td colSpan="6" className={styles.empty}>
                    Không tìm thấy khách hàng nào
                  </td>
                </tr>
              ) : (
                users.map((user) => (
                  <tr key={user._id}>
                    <td>
                      <div className={styles.userInfo}>
                        {user.avatar ? (
                          <img
                            src={user.avatar}
                            alt="avatar"
                            className={styles.avatar}
                          />
                        ) : (
                          <div className={styles.avatarPlaceholder}>
                            <FaUserCircle size={24} color="#fff" />
                          </div>
                        )}
                      </div>
                    </td>
                    <td>{user.username}</td>
                    <td>
                      <span
                        className={`${styles.badgeType} ${
                          styles[user.authType]
                        }`}
                      >
                        {user.authType}
                      </span>
                    </td>
                    <td>
                      {new Date(user.createdAt).toLocaleDateString("vi-VN")}
                    </td>
                    <td>
                      <span
                        className={`${styles.statusBadge} ${
                          user.isBlocked ? styles.blocked : styles.active
                        }`}
                      >
                        {user.isBlocked ? "Đã khóa" : "Hoạt động"}
                      </span>
                    </td>
                    <td>
                      <button
                        className={`${styles.actionBtn} ${
                          user.isBlocked ? styles.btnUnlock : styles.btnLock
                        }`}
                        onClick={() =>
                          handleToggleBlock(user._id, user.isBlocked)
                        }
                        disabled={processingId === user._id}
                        title={user.isBlocked ? "Mở khóa" : "Khóa tài khoản"}
                      >
                        {processingId === user._id ? (
                          "..."
                        ) : user.isBlocked ? (
                          <FaUnlock />
                        ) : (
                          <FaLock />
                        )}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* PAGINATION */}
      {totalPage > 1 && (
        <div className={styles.pagination}>
          <button
            className={styles.pageBtn}
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
          >
            <FaChevronLeft />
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
            <FaChevronRight />
          </button>
        </div>
      )}
    </div>
  );
};

export default UserManager;
