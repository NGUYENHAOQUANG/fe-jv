import { LuMinus } from "react-icons/lu";
import { RiArrowDownWideFill } from "react-icons/ri";
import classNames from "classnames";
import styles from "./styles.module.scss";
function Accordion({ id, head, content, isSelected, handleSelect }) {
  const {
    container,
    title,
    actives,
    contentMenu,
    contentMenuActive,
    borderBottom,
  } = styles;

  return (
    <div className={container}>
      <div
        onClick={() => handleSelect(id)}
        className={classNames(title, { [actives]: isSelected === id })}
      >
        {isSelected === id ? (
          <LuMinus size={20} />
        ) : (
          <RiArrowDownWideFill size={20} />
        )}
        {head}
      </div>
      <div
        className={classNames(contentMenu, borderBottom, {
          [contentMenuActive]: isSelected === id,
        })}
      >
        {content}
      </div>
    </div>
  );
}

export default Accordion;
