import { useState, createContext } from "react";

export const SearchBarContext = createContext();

export const SearchBarProvider = ({ children }) => {
  const [isOpenSearch, setIsOpenSearch] = useState(false);
  return (
    <SearchBarContext.Provider value={{ isOpenSearch, setIsOpenSearch }}>
      {children}
    </SearchBarContext.Provider>
  );
};
