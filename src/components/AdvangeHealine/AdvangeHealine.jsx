import styles from "./styles.module.scss";
import MainLayout from "../Layout/Layout";
import Header from "../Header/Header";
export default function AdvangeHealine() {
  const { container, headLine, middleBox, des, title } = styles;
  return (
    <MainLayout>
      <div className={container}>
        <div className={middleBox}>
          <div>
            <p className={des}>don't miss super offers</p>
          </div>
          <div>
            <div className={title}>Our best products</div>
          </div>
        </div>
        <div className={headLine}></div>
      </div>
    </MainLayout>
  );
}
