import { createContext, useEffect, useState } from "react";
import { getProducts } from "@apis/productService";
import axiosClient from "@apis/axiosClient";

export const OurShopContext = createContext();

export const OurShopProvider = ({ children }) => {
  const sortOptions = [
    { label: "Default sorting", value: "0" },
    { label: "Sort by popularity", value: "1" },
    { label: "Sort by average rating", value: "2" },
    { label: "Sort by latest", value: "3" },
    { label: "low to high", value: "4" },
    { label: "high to low", value: "5" },
  ];

  const showOptions = [
    { label: "8", value: "8" },
    { label: "12", value: "12" },
    { label: "all", value: "all" },
  ];

  const [sortId, setSortId] = useState("0");
  const [showId, setShowId] = useState("8");
  const [isShowGrid, setIsShowGrid] = useState(true);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);

  // Category Logic
  const [categories, setCategories] = useState([]);
  const [categoryId, setCategoryId] = useState("all");

  const fetchCategories = async () => {
    try {
      const res = await axiosClient.get("/category");
      setCategories(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // 1. Logic Load More (CẬP NHẬT)
  const handleLoadMore = () => {
    const query = {
      sortType: sortId,
      page: +page + 1,
      limit: showId,
      status: "active",
      category: categoryId,
    };
    setLoadingMore(true);
    getProducts(query)
      .then((res) => {
        setProducts((prev) => {
          return [...prev, ...res.contents];
        });
        setTotal(res.total);
        setPage(+res.page);
        setLoadingMore(false);
      })
      .catch((err) => {
        console.log(err);
        setLoadingMore(false);
      });
  };

  const value = {
    sortOptions,
    showOptions,
    sortId,
    setSortId,
    showId,
    setShowId,
    isShowGrid,
    setIsShowGrid,
    products,
    setProducts,
    loading,
    setLoading,
    page,
    setPage,
    total,
    setTotal,
    handleLoadMore,
    loadingMore,
    setLoadingMore,
    categories,
    categoryId,
    setCategoryId
  };

  // 2. Logic Initial Load & Filter Change (CẬP NHẬT)
  useEffect(() => {
    const query = {
      sortType: sortId,
      page: 1,
      limit: showId,
      status: "active",
      category: categoryId,
    };
    setLoading(true);
    getProducts(query)
      .then((res) => {
        setProducts(res.contents);
        setTotal(res.total);
        setPage(res.page);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, [sortId, showId, categoryId]);

  return (
    <OurShopContext.Provider value={value}>{children}</OurShopContext.Provider>
  );
};
