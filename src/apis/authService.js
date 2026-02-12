import axiosClient from "./axiosClient";
import Cookies from "js-cookie";
const register = async (body) => {
  console.log(body);
  return await axiosClient.post("/register", body);
};

const signIn = async (body) => {
  return await axiosClient.post("/login", body);
};

const getInfo = async (userId) => {
  return await axiosClient.get(`/user/info/${userId}`);
};

const googleLogin = async (credential) => {
  return await axiosClient.post("/google-login", { credential });
};

const forgotPassword = async (email) => {
  return await axiosClient.post("/forgot-password", { email });
};

const resetPassword = async (token, newPassword) => {
  return await axiosClient.post("/reset-password", { token, newPassword });
};
export {
  register,
  signIn,
  getInfo,
  googleLogin,
  forgotPassword,
  resetPassword,
};
