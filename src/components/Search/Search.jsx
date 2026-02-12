// components/Search/Search.jsx

import styles from "./styles.module.scss";
import { useContext, useEffect, useState } from "react";
import TrendingButton from "./TrendingButton/TrendingButton";
import { IoSearchOutline } from "react-icons/io5";
import Button from "../Button/Button";
import ItemSearch from "./Itemsearch/ItemSearch";
import { RiCloseLargeFill } from "react-icons/ri";
import data from "./data";
import classNames from "classnames";
import { SearchBarContext } from "../../contexts/SearchBarProvider";
import { searchProducts } from "../../apis/productService";
import { useNavigate } from "react-router-dom";

// --- 1. (ĐÃ THAY ĐỔI) DANH SÁCH TỪ KHÓA TRENDING ---
// --- KHÔNG DÙNG DỮ LIỆU CỨNG NỮA ---
import axiosClient from "@/apis/axiosClient";

function Search() {
  const {
    container,
    mainContainer,
    search,
    result,
    overlay,
    title,
    func,
    trending,
    btn,
    product,
    close,
    slideMainContainer,
    noResults,
  } = styles;
  const { isOpenSearch, setIsOpenSearch } = useContext(SearchBarContext);
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  // New State
  const [categories, setCategories] = useState([]);
  const [trendingKeys, setTrendingKeys] = useState([]);
  const [popularCats, setPopularCats] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Fetch Data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [catsRes, trendRes, popCatRes] = await Promise.all([
          axiosClient.get("/category"), // All cats for dropdown
          axiosClient.get("/category/trending"),
          axiosClient.get("/category/popular"),
        ]);
        setCategories(catsRes.data);
        setTrendingKeys(trendRes.data);
        setPopularCats(popCatRes.data);
      } catch (err) {
        console.error("Error fetching search data", err);
      }
    };
    if (isOpenSearch) {
      fetchData();
    }
  }, [isOpenSearch]);

  const handle = () => {
    setIsOpenSearch((prev) => !prev);
  };

  useEffect(() => {
    document.body.style.overflow = isOpenSearch ? "hidden" : "unset";

    if (!isOpenSearch) {
      setSearchQuery("");
      setSearchResults([]);
      setHasSearched(false);
      setSelectedCategory("All"); // Reset category when closing
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpenSearch]);

  // --- LOGIC TÌM KIẾM (GIỮ NGUYÊN) ---
  useEffect(() => {
    if (searchQuery.trim() === "") {
      setSearchResults([]);
      setHasSearched(false);
      return;
    }

    setIsLoading(true);
    setHasSearched(true);

    const delayDebounceFn = setTimeout(async () => {
      try {
        const data = await searchProducts(searchQuery, selectedCategory);
        setSearchResults(data.contents);
      } catch (error) {
        console.error("Lỗi tìm kiếm:", error);
        setSearchResults([]);
      } finally {
        setIsLoading(false);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery, selectedCategory]);

  // --- HÀM XỬ LÝ CLICK (GIỮ NGUYÊN) ---
  const handleTrendingClick = (keyword) => {
    setSearchQuery(keyword);
  };

  // --- HÀM RENDER KẾT QUẢ (GIỮ NGUYÊN) ---
  const renderResults = () => {
    if (isLoading) {
      return <p>Đang tìm kiếm...</p>;
    }

    if (searchResults.length > 0) {
      return (
        <>
          <p className={title}>Kết quả tìm kiếm</p>
          <div className={product}>
            {searchResults.map((item) => (
              <ItemSearch
                key={item._id}
                productId={item._id}
                image={item.images[0]}
                name={item.name}
                price={item.price}
              />
            ))}
          </div>
        </>
      );
    }

    if (hasSearched && searchResults.length === 0) {
      return (
        <p className={noResults}>
          Không tìm thấy sản phẩm nào cho "{searchQuery}"
        </p>
      );
    }

    return (
      <>
        <p className={title}>Popular Categories</p>
        <div className={product}>
          {popularCats.map((cat) => (
            <div
              key={cat._id}
              onClick={() => {
                // Điều hướng sang trang shop, filter theo category này
                // Lưu ý: Cần update context ở Shop page để nhận categoryId này
                // Nhưng ở đây ta cứ navigate trước.
                navigate("/shop");
                // TODO: Truyền state hoặc query param để Shop page biết đường lọc
                // Cách đơn giản nhất là set vào localStorage hoặc dùng query param
                // Ví dụ: navigate(`/shop?category=${cat._id}`)
                setIsOpenSearch(false);
              }}
              style={{ cursor: "pointer", textAlign: "center" }}
            >
              <img
                src={cat.imageUrl || "https://via.placeholder.com/150"}
                alt={cat.name}
                style={{
                  width: "200px",
                  height: "200px",
                  objectFit: "cover",
                  borderRadius: "4px",
                }}
              />
              <p
                style={{
                  marginTop: "10px",
                  textTransform: "uppercase",
                  fontWeight: "600",
                }}
              >
                {cat.name}
              </p>
              {/* <p>{cat.totalSold} sold</p> */}
            </div>
          ))}
        </div>
        <Button
          content="VIEW ALL CATEGORIES"
          onClick={() => {
            navigate("/Shop");
            setIsOpenSearch(false);
          }}
        />
      </>
    );
  };

  // --- PHẦN JSX (GIỮ NGUYÊN, TỰ ĐỘNG CẬP NHẬT) ---
  return (
    <div className={container}>
      <div
        onClick={handle}
        className={classNames({ [overlay]: isOpenSearch })}
      ></div>
      <div
        className={classNames(mainContainer, {
          [slideMainContainer]: isOpenSearch,
        })}
      >
        <div onClick={handle} className={close}>
          <RiCloseLargeFill size={30} />
        </div>

        <div className={search}>
          <h2 className={title}>what are you looking for?</h2>
          <div className={func}>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="All">All Categories</option>
              {categories.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.name}
                </option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Search for products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <div
              className={btn}
              onClick={() => searchProducts(searchQuery, selectedCategory)}
            >
              <IoSearchOutline size={18} />
              search
            </div>
          </div>

          <div className={trending}>
            <p>TRENDING SEARCHS:</p>
            {trendingKeys.length > 0 ? (
              trendingKeys.map((keyword) => (
                <TrendingButton
                  key={keyword}
                  onClick={() => handleTrendingClick(keyword)}
                >
                  {keyword}
                </TrendingButton>
              ))
            ) : (
              <span>(No trending data)</span>
            )}
          </div>
        </div>

        <div className={result}>{renderResults()}</div>
      </div>
    </div>
  );
}

export default Search;
