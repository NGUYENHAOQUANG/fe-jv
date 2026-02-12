import styles from "./styles.module.scss";
import CountdownTime from "../countdownTime/CountdownTime";

function CountdownBanner() {
  const { container, contianerTime } = styles;
  const targetDate = new Date();
  targetDate.setMonth(targetDate.getMonth() + 1);
  return (
    <div className={container}>
      <div className={contianerTime}>
        <CountdownTime targetDate={targetDate} />
      </div>
    </div>
  );
}

export default CountdownBanner;
