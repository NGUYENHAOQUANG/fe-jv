import { createContext, useEffect, useState } from "react";
import Cookies from "js-cookie";
import { getInfo } from "../apis/authService";
import Cookie from "js-cookie";
import { useNavigate } from "react-router-dom";
export const StoreContext = createContext();

export const StoreProvider = ({ children }) => {
  const [userInfo, setUserInfo] = useState(null);
  const [userId, setUserId] = useState(Cookies.get("userId"));
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const handleLogout = () => {
    Cookie.remove("userId");
    Cookie.remove("accessToken");
    Cookie.remove("refreshToken");
    setUserInfo(null);
    navigate("/");
    window.location.reload();
  };

  useEffect(() => {
    if (userId) {
      setLoading(true);
      getInfo(userId)
        .then((res) => {
          setUserInfo(res.data.data);
          setLoading(false);
        })
        .catch((err) => {
          console.log(err);
          setLoading(false);
        });
    }
  }, [userId]);

  return (
    <StoreContext.Provider
      value={{
        userInfo,
        setUserInfo,
        handleLogout,
        setUserId,
        loading,
        setLoading,
        userId,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};
