import React from "react";
import Lottie from "lottie-react";
import styles from "./styles.module.scss";
import loaderAnimation from "../../assets/loading.json";
import logo from "../../assets/icons/images/Logo-retina.webp";
import classNames from "classnames";

function LoadingPage({ isSimulatingLoad, isPageTransition = false }) {
  const lottieStyle = {
    height: 500,
    width: 500,
  };

  return (
    <div
      className={classNames(styles.loadingOverlay, {
        [styles.fadeOut]: !isSimulatingLoad,
        [styles.pageTransition]: isPageTransition,
      })}
    >
      <div className={styles.lottieContainer}>
        <img src={logo} alt="logo-loading" className={styles.logo} />
        <Lottie
          animationData={loaderAnimation}
          loop={true}
          autoplay={true}
          style={lottieStyle}
        />
        <p className={styles.loadingText}>Đang tải trang...</p>
      </div>
    </div>
  );
}

export default LoadingPage;
