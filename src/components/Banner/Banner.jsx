import styles from "./styles.module.scss";
import Button from "../Button/Button";
import { useNavigate } from "react-router-dom";
export default function Banner() {
  const { container, content, title, des } = styles;
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/shop");
  };
  return (
    <div className={container}>
      <div className={content}>
        <h1 className={title}>XStore Marseille</h1>
        <div className={des}>
          Make yours celebrations even more special this years with beautiful
        </div>
        <Button onClick={handleClick} content={"Go to shop"} />
      </div>
    </div>
  );
}
