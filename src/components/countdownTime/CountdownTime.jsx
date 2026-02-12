import React, { useEffect, useState } from "react";
import styles from "./styles.module.scss";
import Button from "../Button/Button";
import { useNavigate } from "react-router-dom";

const CountdownTime = ({ targetDate }) => {
  const {
    containerTime,
    container,
    containerTimeItem,
    title,
    boxContent,
    timeNumber,
    timeText,
  } = styles;
  const navigate = useNavigate();

  const calculateTimeLeft = () => {
    const difference = +new Date(targetDate) - +new Date();
    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    } else {
      timeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }
    return timeLeft;
  };

  const [timeLeft, setTimeleft] = useState(calculateTimeLeft());

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeleft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(interval);
  }, [targetDate]); // Thêm dependency targetDate cho chuẩn

  return (
    <div className={container}>
      <div className={containerTime}>
        {Object.keys(timeLeft).map((interval) => (
          <div key={interval} className={containerTimeItem}>
            {/* Cấu trúc lại để dễ CSS responsive */}
            <div className={boxContent}>
              <span className={timeNumber}>
                {String(timeLeft[interval]).padStart(2, "0")}
              </span>
              <span className={timeText}>{interval}</span>
            </div>
          </div>
        ))}
      </div>

      <p className={title}>The classics make a comeback</p>

      <Button
        content={"Buy Now"}
        onClick={() => {
          navigate("/shop");
        }}
      />
    </div>
  );
};
export default CountdownTime;
