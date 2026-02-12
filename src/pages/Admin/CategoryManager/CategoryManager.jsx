
import React, { useEffect, useState } from "react";
import axiosClient from "@/apis/axiosClient";
import styles from "./styles.module.scss";
import Button from "@/components/Button/Button";
import { toast } from "react-toastify";
import TableLoading from "@/components/TableLoading/TableLoading";
import { FaEdit, FaTrash, FaPlus, FaTimes, FaSearch, FaCamera, FaSpinner } from "react-icons/fa";

const CategoryManager = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("create");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [formData, setFormData] = useState({ name: "", description: "", imageUrl: "" });
  const [searchTerm, setSearchTerm] = useState("");
  const fileInputRef = React.useRef(null);
  const [isUploading, setIsUploading] = useState(false);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const url = searchTerm 
        ? `/category?search=${encodeURIComponent(searchTerm)}` 
        : "/category";
      const res = await axiosClient.get(url);
      setCategories(res.data);
    } catch (error) {
      toast.error("Lỗi tải danh mục");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchCategories();
    }, 500);
    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm]);

  const openModal = (type, category = null) => {
    setModalType(type);
    setSelectedCategory(category);
    if (type === "edit" && category) {
      setFormData({ 
        name: category.name, 
        description: category.description || "",
        imageUrl: category.imageUrl || ""
      });
    } else {
      setFormData({ name: "", description: "", imageUrl: "" });
    }
    setShowModal(true);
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
      setFormData({ ...formData, imageUrl: res.data.url });
      toast.success("Tải ảnh thành công");
    } catch {
      toast.error("Lỗi upload ảnh");
    } finally {
      setIsUploading(false);
      e.target.value = null;
    }
  };

  const handleRemoveImage = () => {
    setFormData({ ...formData, imageUrl: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (modalType === "create") {
        await axiosClient.post("/category", formData);
        toast.success("Thêm danh mục thành công");
      } else {
        await axiosClient.put(`/category/${selectedCategory._id}`, formData);
        toast.success("Cập nhật danh mục thành công");
      }
      setShowModal(false);
      fetchCategories();
    } catch (error) {
      toast.error(error.response?.data?.message || "Lỗi xử lý");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa danh mục này?")) {
      try {
        await axiosClient.delete(`/category/${id}`);
        toast.success("Xóa danh mục thành công");
        fetchCategories();
      } catch (error) {
        toast.error(error.response?.data?.message || "Lỗi xóa danh mục");
      }
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.headerAction}>
        <h3>Quản lý danh mục</h3>
        <Button
          content={<><FaPlus /> Thêm mới</>}
          onClick={() => openModal("create")}
        />
      </div>

      <div className={styles.toolbar}>
        <div className={styles.searchBox}>
          <FaSearch className={styles.searchIcon} />
          <input
            type="text"
            placeholder="Tìm kiếm danh mục..."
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
                <th width="15%">Hình ảnh</th>
                <th width="25%">Tên danh mục</th>
                <th width="40%">Mô tả</th>
                <th width="20%">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {!loading && categories.length === 0 ? (
                <tr>
                  <td colSpan="3" className={styles.emptyMsg}>
                    Không tìm thấy danh mục nào
                  </td>
                </tr>
              ) : (
                categories.map((item) => (
                  <tr key={item._id}>
                    <td>
                      {item.imageUrl ? (
                        <img src={item.imageUrl} alt="" style={{width: '60px', height: '60px', objectFit: 'cover', borderRadius: '4px'}} />
                      ) : (
                        <div style={{width: '60px', height: '60px', background: '#f5f5f5', borderRadius: '4px'}}></div>
                      )}
                    </td>
                    <td className={styles.nameCell}>
                      <strong>{item.name}</strong>
                    </td>
                    <td>{item.description}</td>
                    <td>
                      <div className={styles.actionBtns}>
                        <button
                          className={`${styles.btnIcon} ${styles.edit}`}
                          onClick={() => openModal("edit", item)}
                          title="Chỉnh sửa"
                        >
                          <FaEdit />
                        </button>
                        <button
                          className={`${styles.btnIcon} ${styles.delete}`}
                          onClick={() => handleDelete(item._id)}
                          title="Xóa danh mục"
                        >
                          <FaTrash />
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

      {showModal && (
        <div className={styles.modalOverlay} onClick={() => setShowModal(false)}>
          <div className={styles.modalContent} onClick={e => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h4>{modalType === "create" ? "Thêm danh mục" : "Cập nhật danh mục"}</h4>
              <FaTimes className={styles.closeIcon} onClick={() => setShowModal(false)} />
            </div>
            <div className={styles.modalBody}>
              <form onSubmit={handleSubmit}>
                <div className={styles.formGroup}>
                  <label>Tên danh mục *</label>
                  <input
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                  />
                </div>
                
                <div className={styles.formGroup}>
                  <label>Hình ảnh</label>
                  <input
                    type="file"
                    hidden
                    ref={fileInputRef}
                    onChange={handleFileSelect}
                    accept="image/*"
                  />
                  <div 
                    className={styles.imageGrid} 
                    style={{ gridTemplateColumns: "150px" }} // Override grid for single image
                  >
                    <div
                      className={styles.imageSlot}
                      onClick={() => fileInputRef.current.click()}
                      style={{ aspectRatio: '1/1' }}
                    >
                      {isUploading ? (
                        <FaSpinner className={styles.spin} />
                      ) : formData.imageUrl ? (
                        <>
                          <img src={formData.imageUrl} alt="" />
                          <div
                            className={styles.removeImg}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleRemoveImage();
                            }}
                          >
                            <FaTimes />
                          </div>
                        </>
                      ) : (
                        <>
                          <FaCamera size={24} color="#ccc" />
                          <span className={styles.slotLabel}>Thêm ảnh</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label>Mô tả</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                  />
                </div>
                <div className={styles.modalFooter}>
                  <button type="button" className={styles.btnCancel} onClick={() => setShowModal(false)}>
                    Hủy
                  </button>
                  <button type="submit" className={styles.btnSubmit}>
                    Lưu lại
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryManager;
