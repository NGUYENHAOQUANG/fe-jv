import React, { useState, useMemo, useEffect } from "react";
import styles from "./styles.module.scss";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import logo from "../../assets/icons/images/Footer_Logo.webp";

// DỮ LIỆU CỬA HÀNG (Đã chuẩn hóa Quận/Huyện)
const storeData = [
  {
    id: 1,
    name: "Marseille NGUYỄN GIA TRÍ (D2)",
    address: "Khu Công nghệ cao TP.HCM, Đường D1, P.Long Thạnh Mỹ, TP. Thủ Đức",
    phone: "028.6272.3227",
    hours: "9:00 am - 10:00 pm",
    type: "Standard",
    city: "TP.HCM",
    district: "TP. Thủ Đức",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3918.520288007304!2d106.7845943147496!3d10.847972292273033!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3175270c2f7c0001%3A0x6b83ce2037920a6!2zS2h1IEMwbmcgbmdo4buHIGNhbyBUUC5IQ00!5e0!3m2!1svi!2s!4v1626078923456!5m2!1svi!2s",
  },
  {
    id: 2,
    name: "Marseille ĐẶNG THỊ NHU",
    address: "475A Điện Biên Phủ, Phường 25, Bình Thạnh, TP.HCM",
    phone: "028.6652.6848",
    hours: "9:00 am - 10:00 pm",
    type: "Standard",
    city: "TP.HCM",
    district: "Quận Bình Thạnh",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.125120810273!2d106.71230831474916!3d10.801727892304416!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x317528a459cb43ab%3A0x6c3d29d370b52a7e!2zxJDhuqFpIGjhu41jIEh1dGVjaA!5e0!3m2!1svi!2s!4v1626078923456!5m2!1svi!2s",
  },
  {
    id: 3,
    name: "Marseille LÊ VĂN SỸ",
    address: "31/36 Đ. Ung Văn Khiêm, Phường Thạnh Mỹ Tây, Bình Thạnh, TP.HCM",
    phone: "028.6652.0088",
    hours: "9:00 am - 10:00 pm",
    type: "Standard",
    city: "TP.HCM",
    district: "Quận Bình Thạnh",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.062453673648!2d106.71971731474922!3d10.806509992301047!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x317527dd973d4c21%3A0x6697193233267769!2zMzEvMzYgVW5nIFbEg24gS2hpw6ptLCBQaMaw4budbmcgMjUsIELDrG5oIFRo4bqhbmgsIFRow6BuaCBwaOG7kSBI4buTIENow60gTWluaA!5e0!3m2!1svi!2s!4v1626078923456!5m2!1svi!2s",
  },
  {
    id: 4,
    name: "Marseille NGUYỄN TRÃI",
    address: "Khu Công nghệ cao XLHN, Hiệp Phú, Thủ Đức, TP.HCM",
    phone: "028.6272.3229",
    hours: "9:00 am - 10:00 pm",
    type: "Flagship",
    city: "TP.HCM",
    district: "TP. Thủ Đức",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3918.472392864601!2d106.78652331474965!3d10.851614892270313!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3175276e7ea103df%3A0xb6cf10bb7d719327!2zS2h1IEPDtG5nIG5naOG7hyBjYW8gVFAuSENN!5e0!3m2!1svi!2s!4v1626078923456!5m2!1svi!2s",
  },
  {
    id: 5,
    name: "Marseille HÀNG BÔNG",
    address: "120 Hàng Bông, Phường Hàng Bông, Quận Hoàn Kiếm, Hà Nội",
    phone: "024.6653.4846",
    hours: "9:00 am - 10:00 pm",
    type: "Standard",
    city: "Hà Nội",
    district: "Quận Hoàn Kiếm",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3724.096814183651!2d105.84252331488338!3d21.028811885998365!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135ab9bd9861ca1%3A0xe7887f7b72ca17a9!2zMTIwIEjDoG5nIELDtG5nLCBIw6BuZyBCw7RuZywgSG_DoG4gS2nhur9tLCBIw6AgTuG7mWk!5e0!3m2!1svi!2s!4v1626078923456!5m2!1svi!2s",
  },
];

const allCities = [
  "Tất cả tỉnh thành",
  ...new Set(storeData.map((s) => s.city)),
];
const allTypes = ["Loại cửa hàng", ...new Set(storeData.map((s) => s.type))];

function Contact() {
  const [cityFilter, setCityFilter] = useState(allCities[0]);
  const [districtFilter, setDistrictFilter] = useState("Quận / Huyện");
  const [typeFilter, setTypeFilter] = useState(allTypes[0]);
  const [districts, setDistricts] = useState(["Quận / Huyện"]);
  const [selectedStore, setSelectedStore] = useState(storeData[0]);

  // Cập nhật danh sách quận huyện khi chọn thành phố
  useEffect(() => {
    if (cityFilter === allCities[0]) {
      setDistricts(["Quận / Huyện"]);
    } else {
      const cityDistricts = [
        "Quận / Huyện",
        ...new Set(
          storeData.filter((s) => s.city === cityFilter).map((s) => s.district)
        ),
      ];
      setDistricts(cityDistricts);
    }
    setDistrictFilter("Quận / Huyện");
  }, [cityFilter]);

  // Logic lọc cửa hàng
  const filteredStores = useMemo(() => {
    return storeData.filter((store) => {
      const matchCity =
        cityFilter === allCities[0] || store.city === cityFilter;
      const matchDistrict =
        districtFilter === "Quận / Huyện" || store.district === districtFilter;
      const matchType = typeFilter === allTypes[0] || store.type === typeFilter;
      return matchCity && matchDistrict && matchType;
    });
  }, [cityFilter, districtFilter, typeFilter]);

  // Tự động chọn cửa hàng đầu tiên khi filter thay đổi
  useEffect(() => {
    if (filteredStores.length > 0) {
      const isVisible = filteredStores.some((s) => s.id === selectedStore?.id);
      if (!isVisible) setSelectedStore(filteredStores[0]);
    } else {
      setSelectedStore(null);
    }
  }, [filteredStores, selectedStore]);

  return (
    <>
      <Header />
      <div className={styles.contactPage}>
        <div className={styles.title}>HỆ THỐNG CỬA HÀNG CHÍNH THỨC</div>

        {/* --- THANH FILTER --- */}
        <div className={styles.filterBar}>
          <div className={styles.logoWrapper}>
            <img src={logo} alt="logo-store" />
          </div>

          <div className={styles.filterInputs}>
            <select
              value={cityFilter}
              onChange={(e) => setCityFilter(e.target.value)}
            >
              {allCities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>

            <select
              value={districtFilter}
              onChange={(e) => setDistrictFilter(e.target.value)}
              disabled={cityFilter === allCities[0]}
            >
              {districts.map((district) => (
                <option key={district} value={district}>
                  {district}
                </option>
              ))}
            </select>

            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
            >
              {allTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* --- NỘI DUNG CHÍNH (LIST + MAP) --- */}
        <div className={styles.mainContent}>
          {/* Cột Trái: Danh sách */}
          <div className={styles.storeListWrapper}>
            <div className={styles.storeList}>
              {filteredStores.length > 0 ? (
                filteredStores.map((store) => (
                  <div
                    key={store.id}
                    className={`${styles.storeItem} ${
                      selectedStore && selectedStore.id === store.id
                        ? styles.active
                        : ""
                    }`}
                    onClick={() => setSelectedStore(store)}
                  >
                    <h4 className={styles.storeName}>{store.name}</h4>
                    <p className={styles.storeInfo}>{store.address}</p>
                    <p className={styles.storeInfo}>SĐT: {store.phone}</p>
                    <p className={styles.storeInfo}>Giờ: {store.hours}</p>
                    <span className={styles.storeType}>{store.type}</span>
                  </div>
                ))
              ) : (
                <p className={styles.noResults}>Không tìm thấy cửa hàng.</p>
              )}
            </div>
          </div>

          {/* Cột Phải: Bản đồ */}
          <div className={styles.mapContainer}>
            {selectedStore ? (
              <iframe
                src={selectedStore.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                title="Google Maps"
              ></iframe>
            ) : (
              <div className={styles.mapPlaceholder}>
                Chọn cửa hàng để xem bản đồ
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Contact;
