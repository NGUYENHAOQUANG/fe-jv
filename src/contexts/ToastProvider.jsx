import { createContext } from "react";
import { ToastContainer, toast } from "react-toastify";

const value = { toast };
export const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
  return (
    <ToastContext.Provider value={value}>
      {children}
      <ToastContainer autoClose={1000} />
    </ToastContext.Provider>
  );
};
