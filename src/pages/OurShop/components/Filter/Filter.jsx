import { useContext } from "react";
import { BsGrid3X3Gap } from "react-icons/bs";
import { CiCircleList } from "react-icons/ci";
import styles from "./styles.module.scss";
import RenderSelect from "./RenderSelect";
import { OurShopContext } from "@contexts/OurShopProvider";

function Filter() {
  const { container, sortBox, iconBox, showBox, selectSort, selectShow, icon } =
    styles;
  const { sortOptions, showOptions, setSortId, setShowId, setIsShowGrid, categories, setCategoryId } =
    useContext(OurShopContext);

  const categoryOptions = [
    { label: "All Categories", value: "all" },
    ...categories.map((c) => ({ label: c.name, value: c._id })),
  ];

  const getValue = (value, type) => {
    if (type === "sort") setSortId(value);
    else if (type === "show") setShowId(value);
    else if (type === "category") setCategoryId(value);
  };

  const handleIsShowGrid = (type) => {
    if (type === "grid") setIsShowGrid(true);
    else setIsShowGrid(false);
  };

  return (
    <div className={container}>
      <div className={sortBox}>
        <RenderSelect
          data={categoryOptions}
          getValue={getValue}
          className={selectSort}
          type="category"
        />
        <RenderSelect
          data={sortOptions}
          getValue={getValue}
          className={selectSort}
          type="sort"
        />

        <div className={iconBox}>
          <BsGrid3X3Gap
            onClick={() => handleIsShowGrid("grid")}
            className={icon}
            size={20}
          />
          <CiCircleList
            onClick={() => handleIsShowGrid("list")}
            className={icon}
            size={25}
          />
        </div>
      </div>

      <div className={showBox}>
        <span>show</span>
        <RenderSelect
          data={showOptions}
          getValue={getValue}
          className={selectShow}
          type="show"
        />
      </div>
    </div>
  );
}

export default Filter;
