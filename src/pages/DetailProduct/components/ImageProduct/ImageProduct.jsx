import React from "react";
import styles from "./styles.module.scss";
import ImageZoom from "react-image-zooom";
import Skeleton from "react-loading-skeleton";

function ImageProduct({ data, loading }) {
  const { container, skeletonGrid } = styles;

  return (
    <div className={container}>
      {loading ? (
        <div className={skeletonGrid}>
          {[...Array(4)].map((_, index) => (
            <Skeleton
              key={index}
              width={295}
              height={352}
              baseColor="#e0e0e0"
              highlightColor="#f5f5f5"
              borderRadius={8}
            />
          ))}
        </div>
      ) : (
        data.images?.map((item, index) => (
          <ImageZoom
            key={index}
            src={item || ""}
            alt="image"
            width="295px"
            height="352px"
            fullWidth={true}
          />
        ))
      )}
    </div>
  );
}

export default ImageProduct;
