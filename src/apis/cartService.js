import axiosClient from "./axiosClient";

const addProductToCart = (data) => {
  return axiosClient.post("/cart", data);
};

const getCart = (userId) => {
  return axiosClient.get(`/cart/${userId}`);
};

const deleteItemCart = (data) => {
  return axiosClient.delete("/cart/deleteItem", { data: data });
};

const deleteCartAll = (userId) => {
  return axiosClient.delete("/cart/delete/", { data: { userId } });
};
export { addProductToCart, getCart, deleteItemCart, deleteCartAll };
