import axiosClient from "./axiosClient";

const createOrder = (data) => {
  return axiosClient.post("/orders", data);
};

const getDetailsOrder = (id) => {
  return axiosClient.get(`/orders/${id}`);
};

const getOrdersByUser = () => {
  return axiosClient.get("/orders");
};

const deleteOrder = (id) => {
  return axiosClient.delete(`/orders/${id}`);
};
const updateOrder = (orderId, data) => {
  return axiosClient.put(`/orders/${orderId}`, data);
};
export {
  createOrder,
  getDetailsOrder,
  getOrdersByUser,
  deleteOrder,
  updateOrder,
};
