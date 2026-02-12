import { useEffect, useState } from "react";
import useScrollHanding from "./useScrollHanding";

const useTranlateXImage = () => {
  const { scrollDriction, scrollPosition } = useScrollHanding();
  const [translateXPosition, setTranslateXPosition] = useState(80);

  const handleTranlateX = () => {
    if (scrollDriction === "down" && scrollPosition >= 1800) {
      setTranslateXPosition(
        translateXPosition <= 0 ? 0 : translateXPosition - 1
      );
    } else {
      if (scrollDriction === "up") {
        setTranslateXPosition(
          translateXPosition >= 80 ? 80 : translateXPosition + 1
        );
      }
    }
  };

  useEffect(() => {
    handleTranlateX();
  }, [scrollPosition]);

  return { translateXPosition };
};

export default useTranlateXImage;
