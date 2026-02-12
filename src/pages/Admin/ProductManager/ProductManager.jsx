import React, { useEffect, useState, useRef } from "react";
import axiosClient from "@/apis/axiosClient";
import styles from "./styles.module.scss";
import Button from "@/components/Button/Button";
import TableLoading from "@/components/TableLoading/TableLoading";
import { toast } from "react-toastify";
import { formatCurrency } from "@/utils/helper"; // Import format tiền
import {
  FaEdit,
  FaTrash,
  FaEye,
  FaTimes,
  FaPlus,
  FaCamera,
  FaChevronLeft,
  FaChevronRight,
  FaSpinner,
  FaPause,
  FaPlay,
  FaSearch,
  FaFilter,
} from "react-icons/fa";

const ProductManager = () => {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [totalPage, setTotalPage] = useState(0);
  const [categories, setCategories] = useState([]);

  // Search & Filter
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");

  // Modal & Upload
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const fileInputRef = useRef(null);
  const [uploadingSlot, setUploadingSlot] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  // Form
  const initialFormState = {
    name: "",
    price: "",
    description: "",
    type: "",
    category: "",
    material: "",
    size: [],
    images: ["", "", "", ""],
  };
  const [formData, setFormData] = useState(initialFormState);

  // --- API CALLS ---
  const fetchProducts = async () => {
    setLoading(true);
    try {
      // CẬP NHẬT: Sử dụng endpoint dành riêng cho Admin
      let url = `/admin/products?page=${page}&limit=10&sortType=0`;

      if (searchTerm.trim()) {
        url += `&search=${encodeURIComponent(searchTerm.trim())}`;
      }

      if (filterStatus !== "all") {
        url += `&status=${filterStatus}`;
      }
      
      if (filterCategory !== "all") {
        url += `&category=${filterCategory}`;
      }

      const res = await axiosClient.get(url);

      if (res && res.data) {
        setProducts(res.data.contents || []);
        setTotalPage(Math.ceil((res.data.total || 0) / 10));
      }
    } catch (error) {
      if (error.response?.status === 404) {
        setProducts([]);
        setTotalPage(0);
      } else {
        toast.error("Lỗi tải dữ liệu");
      }
    } finally {
      setTimeout(() => setLoading(false), 300);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await axiosClient.get("/category");
      setCategories(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      setPage(1);
      fetchProducts();
    }, 500);
    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm, filterStatus, filterCategory]);

  useEffect(() => {
    if (!searchTerm) fetchProducts();
  }, [page]);

  // --- HANDLERS ---
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  const handleSizeChange = (e) => {
    const sizes = e.target.value
      .split(",")
      .map((s) => ({ name: s.trim(), quantity: 100 }));
    setFormData({ ...formData, size: sizes });
  };

  // Upload
  const triggerFileUpload = (index) => {
    setUploadingSlot(index);
    fileInputRef.current.click();
  };
  const handleFileSelect = async (e) => {
    const file = e.target.files[0];
    if (!file || !file.type.startsWith("image/"))
      return toast.error("File phải là ảnh");
    setIsUploading(true);
    try {
      const uploadData = new FormData();
      uploadData.append("image", file);
      const res = await axiosClient.post("/upload", uploadData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      const newImages = [...formData.images];
      newImages[uploadingSlot] = res.data.url;
      setFormData({ ...formData, images: newImages });
      toast.success("Tải ảnh thành công");
    } catch {
      toast.error("Lỗi upload ảnh");
    } finally {
      setIsUploading(false);
      e.target.value = null;
    }
  };
  const handleRemoveImage = (index) => {
    const newImages = [...formData.images];
    newImages[index] = "";
    setFormData({ ...formData, images: newImages });
  };

  // Modal Action
  const openModal = (type, product = null) => {
    setModalType(type);
    setSelectedProduct(product);
    setShowModal(true);
    if (type === "create") setFormData(initialFormState);
    else if (product) {
      const filledImages = [...product.images];
      while (filledImages.length < 4) filledImages.push("");
      
      setFormData({
         ...product,
         images: filledImages,
         category: product.category || "" 
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.images[0] || !formData.images[1])
      return toast.warning("Cần 2 ảnh đầu tiên");
    const cleanData = {
      ...formData,
      images: formData.images.filter((img) => img.trim() !== ""),
    };
    try {
      if (modalType === "create") {
        await axiosClient.post("/product", cleanData);
        toast.success("Thêm thành công");
      } else {
        await axiosClient.put(`/product/${selectedProduct._id}`, cleanData);
        toast.success("Cập nhật thành công");
      }
      setShowModal(false);
      fetchProducts();
    } catch {
      toast.error("Lỗi xử lý");
    }
  };

  const handleAction = async (product) => {
    const confirmMsg = product.hasOrders
      ? product.deletedAt
        ? "Mở bán lại sản phẩm này?"
        : "Ngừng kinh doanh sản phẩm này?"
      : "Xóa vĩnh viễn sản phẩm này?";

    if (!window.confirm(confirmMsg)) return;

    try {
      await axiosClient.delete(`/product/${product._id}`);
      toast.success("Thành công");
      fetchProducts();
    } catch {
      toast.error("Lỗi xử lý");
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.headerAction}>
        <h3>Quản lý sản phẩm</h3>
        <Button
          content={
            <>
              <FaPlus /> Thêm mới
            </>
          }
          onClick={() => openModal("create")}
        />
      </div>

      <div className={styles.toolbar}>
        <div className={styles.searchBox}>
          <FaSearch className={styles.searchIcon} />
          <input
            type="text"
            placeholder="Tìm kiếm..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <FaTimes
              className={styles.clearIcon}
              onClick={() => setSearchTerm("")}
            />
          )}
        </div>
        <div className={styles.filterBox}>
          <FaFilter className={styles.filterIcon} />
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            style={{ marginRight: 8 }}
          >
            <option value="all">Tất cả danh mục</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))}
          </select>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">Tất cả trạng thái</option>
            <option value="active">Đang bán</option>
            <option value="inactive">Ngừng KD</option>
          </select>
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
                <th width="10%">Hình ảnh</th>
                <th width="25%">Tên sản phẩm</th>
                <th width="15%">Giá</th>
                <th width="15%">Danh mục</th>
                <th width="15%">Trạng thái</th>
                <th width="20%">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {!loading && products.length === 0 ? (
                <tr>
                  <td colSpan="6" className={styles.emptyMsg}>
                    Không tìm thấy sản phẩm nào
                  </td>
                </tr>
              ) : (
                products.map((p) => (
                  <tr key={p._id}>
                    <td>
                      <img
                        src={p.images[0] || ""}
                        alt=""
                        className={styles.productImg}
                      />
                    </td>
                    <td className={styles.nameCell}>{p.name}</td>
                    {/* Format tiền */}
                    <td style={{ fontWeight: "700" }}>
                      {formatCurrency(p.price)}
                    </td>
                    <td>{p.type}</td>
                    <td>
                      <span
                        className={`${styles.badge} ${
                          p.deletedAt ? styles.inactive : styles.active
                        }`}
                      >
                        {p.deletedAt ? "Ngừng KD" : "Đang bán"}
                      </span>
                    </td>
                    <td>
                      <div className={styles.actionBtns}>
                        <button
                          className={styles.btnIcon}
                          onClick={() => openModal("detail", p)}
                          title="Xem chi tiết"
                        >
                          <FaEye />
                        </button>
                        <button
                          className={styles.btnIcon}
                          onClick={() => openModal("edit", p)}
                          title="Chỉnh sửa / Chuyển danh mục"
                        >
                          <FaEdit />
                        </button>
                        {p.hasOrders ? (
                          p.deletedAt ? (
                            <button
                              className={`${styles.btnIcon} ${styles.resume}`}
                              onClick={() => handleAction(p)}
                              title="Mở bán lại"
                            >
                              <FaPlay />
                            </button>
                          ) : (
                            <button
                              className={`${styles.btnIcon} ${styles.pause}`}
                              onClick={() => handleAction(p)}
                              title="Ngừng kinh doanh"
                            >
                              <FaPause />
                            </button>
                          )
                        ) : (
                          <button
                            className={`${styles.btnIcon} ${styles.delete}`}
                            onClick={() => handleAction(p)}
                            title="Xóa vĩnh viễn"
                          >
                            <FaTrash />
                          </button>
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

      {totalPage > 1 && !searchTerm && (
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

      {/* --- MODAL --- */}
      {showModal && (
        <div
          className={styles.modalOverlay}
          onClick={() => setShowModal(false)}
        >
          <div
            className={styles.modalContent}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.modalHeader}>
              <h4>
                {modalType === "create"
                  ? "Thêm mới"
                  : modalType === "edit"
                  ? "Cập nhật"
                  : "Chi tiết sản phẩm"}
              </h4>
              <FaTimes
                className={styles.closeIcon}
                onClick={() => setShowModal(false)}
              />
            </div>
            <div className={styles.modalBody}>
              {modalType === "detail" ? (
                <div className={styles.detailView}>
                  <div className={styles.detailRow}>
                    <div className={styles.detailLabel}>Tên sản phẩm:</div>
                    <div className={styles.detailValue}>
                      {selectedProduct.name}
                    </div>
                  </div>
                  <div className={styles.detailRow}>
                    <div className={styles.detailLabel}>Giá:</div>
                    <div className={styles.detailValue}>
                      {formatCurrency(selectedProduct.price)}
                    </div>
                  </div>
                  <div className={styles.detailRow}>
                    <div className={styles.detailLabel}>Danh mục:</div>
                    <div className={styles.detailValue}>
                      {selectedProduct.type}
                    </div>
                  </div>
                  <div className={styles.detailRow}>
                    <div className={styles.detailLabel}>Chất liệu:</div>
                    <div className={styles.detailValue}>
                      {selectedProduct.material}
                    </div>
                  </div>
                  <div className={styles.detailRow}>
                    <div className={styles.detailLabel}>Mô tả:</div>
                    <div className={styles.detailValue}>
                      {selectedProduct.description}
                    </div>
                  </div>
                  <div className={styles.detailRow}>
                    <div className={styles.detailLabel}>Size:</div>
                    <div className={styles.detailValue}>
                      {selectedProduct.size?.map((s) => s.name).join(", ")}
                    </div>
                  </div>
                  <div className={styles.detailImages}>
                    {selectedProduct.images?.map((img, i) => (
                      <img key={i} src={img} alt="" />
                    ))}
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className={styles.row}>
                    <div className={styles.col}>
                      <div className={styles.formGroup}>
                        <label className={styles.label}>Tên sản phẩm *</label>
                        <input
                          className={styles.input}
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>
                    <div className={styles.col}>
                      <div className={styles.formGroup}>
                        <label className={styles.label}>Giá (VNĐ) *</label>
                        <input
                          type="number"
                          className={styles.input}
                          name="price"
                          value={formData.price}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>
                  </div>
                  <div className={styles.row}>
                    <div className={styles.col}>
                      <div className={styles.formGroup}>
                        <label className={styles.label}>Danh mục *</label>
                        <select
                          className={styles.select}
                          name="category"
                          value={formData.category} // Use category ID
                          onChange={handleInputChange}
                          required
                        >
                          <option value="">Chọn danh mục</option>
                          {categories.map((cat) => (
                            <option key={cat._id} value={cat._id}>
                              {cat.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className={styles.col}>
                      <div className={styles.formGroup}>
                        <label className={styles.label}>Chất liệu *</label>
                        <input
                          className={styles.input}
                          name="material"
                          value={formData.material}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>
                      Size (cách nhau bởi dấu phẩy)
                    </label>
                    <input
                      className={styles.input}
                      value={formData.size.map((s) => s.name).join(", ")}
                      onChange={handleSizeChange}
                      placeholder="S, M, L, XL"
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Mô tả</label>
                    <textarea
                      className={styles.textarea}
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                    ></textarea>
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>
                      Hình ảnh (Tối đa 4 ảnh) *
                    </label>
                    <input
                      type="file"
                      hidden
                      ref={fileInputRef}
                      onChange={handleFileSelect}
                      accept="image/*"
                    />
                    <div className={styles.imageGrid}>
                      {[0, 1, 2, 3].map((i) => (
                        <div
                          key={i}
                          className={styles.imageSlot}
                          onClick={() => triggerFileUpload(i)}
                        >
                          {isUploading && uploadingSlot === i ? (
                            <FaSpinner className={styles.spin} />
                          ) : formData.images[i] ? (
                            <>
                              <img src={formData.images[i]} alt="" />
                              <div
                                className={styles.removeImg}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleRemoveImage(i);
                                }}
                              >
                                <FaTimes />
                              </div>
                            </>
                          ) : (
                            <>
                              <FaCamera size={24} color="#ccc" />
                              <span className={styles.slotLabel}>
                                {i === 0
                                  ? "Ảnh chính *"
                                  : i === 1
                                  ? "Ảnh Hover *"
                                  : `Ảnh ${i + 1}`}
                              </span>
                            </>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </form>
              )}
            </div>
            {modalType !== "detail" && (
              <div className={styles.modalFooter}>
                <button
                  className={styles.btnCancel}
                  onClick={() => setShowModal(false)}
                >
                  Hủy
                </button>
                <button
                  className={styles.btnSubmit}
                  onClick={handleSubmit}
                  disabled={isUploading}
                >
                  {isUploading ? "Đang tải..." : "Lưu lại"}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductManager;
