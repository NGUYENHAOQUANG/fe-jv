import { OurShopContext } from "@/contexts/OurShopProvider";
import { useContext } from "react";
import { ProductItems } from "../../../../components/ProductItems/ProductItems ";
import styles from "./styles.module.scss";
import classNames from "classnames";
import Button from "@components/Button/Button";
import { AiOutlineLoading3Quarters } from "react-icons/ai";

function ListProduct() {
  const { products, isShowGrid, loading, handleLoadMore, total, loadingMore } =
    useContext(OurShopContext);
  const { container, gridContainer, btnLoadMore, iconLoading } = styles;

  return (
    <>
      <div
        style={{ minHeight: "500px" }}
        className={classNames({
          [container]: isShowGrid, // CSS Grid (4 cột)
          [gridContainer]: !isShowGrid, // CSS Flex Column (1 cột dọc)
        })}
      >
        {loading ? (
          <div>loading...</div>
        ) : (
          products.map((item) => (
            <ProductItems
              key={item.id}
              src={item.images[0]}
              prevSrc={item.images[1]}
              name={item.name}
              prices={item.price}
              details={item}
              isOurShop
            />
          ))
        )}
      </div>

      {!loading && products.length < total && (
        <div className={btnLoadMore}>
          <Button
            content={
              loadingMore ? (
                <AiOutlineLoading3Quarters className={iconLoading} />
              ) : (
                "Load more"
              )
            }
            onClick={handleLoadMore}
          />
        </div>
      )}
    </>
  );
}

export default ListProduct;
