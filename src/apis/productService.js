import axiosClient from "./axiosClient";

const getProducts = async (query) => {
  const { sortType, page, limit, status, category } = query;

  const queryLimit = limit === "all" ? "" : `&limit=${limit}`;
  const queryStatus = status ? `&status=${status}` : "";
  const queryCategory =
    category && category !== "all" ? `&category=${category}` : "";

  const res = await axiosClient.get(
    `/product?sortType=${sortType}&page=${page}${queryLimit}${queryStatus}${queryCategory}`,
  );
  return res.data;
};

const getDetailsProduct = async (id) => {
  const res = await axiosClient.get(`/product/${id}`);
  return res.data;
};

const getRelativeProducts = async (id) => {
  const res = await axiosClient.get(`/related-products/${id}`);
  return res.data;
};

const searchProducts = async (query, categoryId) => {
  if (!query.trim()) {
    return { contents: [] };
  }
  let url = `/product/search?query=${query}`;
  if (categoryId && categoryId !== "All" && categoryId !== "all") {
    url += `&category=${categoryId}`;
  }
  const res = await axiosClient.get(url);
  return res.data;
};

export const getProductsWishlist = async (ids) => {
  const res = await axiosClient.get(`/products/wishlist?ids=${ids}`);
  return res.data;
};

export { getProducts, getDetailsProduct, getRelativeProducts, searchProducts };
