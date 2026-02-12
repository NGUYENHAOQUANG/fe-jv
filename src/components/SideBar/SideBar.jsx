import React, { useContext, useEffect } from "react";
import styles from "./styles.module.scss";
import { SideBarContext } from "../../contexts/SideBarProvider";
import classNames from "classnames";
import { AiOutlineClose } from "react-icons/ai";
import Login from "../ContentSideBar/Login/Login";
import Compare from "../ContentSideBar/Compare/Compare";
import WistList from "../ContentSideBar/WistList/WistList";
import Detail from "../ContentSideBar/Detail/Detail";
import Cart from "../ContentSideBar/Cart/Cart";

function SideBar() {
  const { container, sidebar, overlay, slideSidebar, boxIcon } = styles;

  const { isOpen, setIsOpen, type } = useContext(SideBarContext);

  const handleContentSideBar = () => {
    switch (type) {
      case "login":
        return <Login />;
      case "wishlist":
        return <WistList />;
      case "cart":
        return <Cart />;
      case "compare":
        return <Compare />;
      case "detail":
        return <Detail />;
      default:
        return <Login />;
    }
  };

  const handleTurnSideBar = () => {
    setIsOpen((prev) => !prev);
  };

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <div className={container}>
      <div
        onClick={handleTurnSideBar}
        className={classNames({ [overlay]: isOpen })}
      ></div>
      <div className={classNames(sidebar, { [slideSidebar]: isOpen })}>
        {isOpen && (
          <div onClick={handleTurnSideBar} className={boxIcon}>
            <AiOutlineClose />
          </div>
        )}

        {handleContentSideBar()}
      </div>
    </div>
  );
}

export default SideBar;
