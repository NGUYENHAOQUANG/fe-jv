import { useState, useLayoutEffect } from "react";
import useScrollHanding from "./useScrollHanding";

function useScrollTimeLine() {
  const { scrollDriction, scrollPosition } = useScrollHanding();
  const [translateY, setTranslateY] = useState(0);
  const handleTranlateY = () => {
    if (scrollDriction === "down" && scrollPosition >= 580) {
      setTranslateY((prev) => (prev >= 800 ? 800 : prev + 3.5));
    } else {
      if (scrollDriction === "up" && scrollPosition <= 1400) {
        setTranslateY((prev) => (prev <= 0 ? 0 : prev - 3.5));
      }
    }
  };
  useLayoutEffect(() => {
    handleTranlateY();
  }, [scrollPosition]);

  return { translateY };
}

export default useScrollTimeLine;
