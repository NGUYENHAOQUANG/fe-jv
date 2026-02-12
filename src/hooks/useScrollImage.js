import React from "react";
import { useEffect, useState } from "react";

import useScrollHanding from "./useScrollHanding";

function useScrollImage() {
  const { scrollDriction, scrollPosition } = useScrollHanding();
  const [stranlateY, setStranlateY] = useState(0);

  const handleTranlateY = () => {
    if (scrollDriction === "down" && scrollPosition > 0) {
      setStranlateY((prev) => (prev >= 42 ? 42 : prev + 0.3));
    } else {
      if (scrollDriction === "up") {
        setStranlateY((prev) => (prev <= 0 ? 0 : prev - 0.3));
      }
    }
  };

  useEffect(() => {
    handleTranlateY();
  }, [scrollPosition]);

  console.log(scrollPosition);

  return { stranlateY };
}

export default useScrollImage;
