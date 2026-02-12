import { useEffect, useRef, useState } from "react";

const useScrollHanding = () => {
  // lưu giá trị up hay down
  const [scrollDriction, setScrollDriction] = useState(null);
  //  tạo ref lưu vị trí hiện tại
  const previousScrollPosition = useRef(0);
  //tạo biến lựu vị trí hiện tại của scroll
  const [scrollPosition, setScrollPosition] = useState(0);

  const scrollTracking = () => {
    const currentScrollPosition = window.pageYOffset;

    if (currentScrollPosition > previousScrollPosition.current) {
      setScrollDriction("down");
    } else {
      setScrollDriction("up");
    }

    previousScrollPosition.current =
      currentScrollPosition <= 0 ? 0 : currentScrollPosition;

    setScrollPosition(currentScrollPosition);
  };

  useEffect(() => {
    window.addEventListener("scroll", scrollTracking);
    return () => {
      window.removeEventListener("scroll", scrollTracking);
    };
  }, []);

  return { scrollDriction, scrollPosition };
};

export default useScrollHanding;
