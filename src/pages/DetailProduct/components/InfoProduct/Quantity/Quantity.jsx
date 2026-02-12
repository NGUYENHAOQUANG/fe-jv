import { useEffect, useReducer } from "react";
import styles from "./styles.module.scss";
function reducer(state, action) {
  switch (action.type) {
    case "increase":
      return state + 1;
    case "decrease":
      return Math.max(1, state - 1);
    default:
      return state;
  }
}

function Quantity({ setQuantity }) {
  const { container, btn, content } = styles;
  const [state, dispatch] = useReducer(reducer, 1);

  useEffect(() => {
    setQuantity(state);
  }, [state]); // mọi giá trị hoặc hàm dùng trong useEffect nên có deps

  return (
    <div className={container}>
      <div
        onClick={() => {
          dispatch({ type: "decrease" });
        }}
        className={btn}
      >
        -
      </div>
      <div className={content}>{state}</div>
      <div
        onClick={() => {
          dispatch({ type: "increase" });
        }}
        className={btn}
      >
        +
      </div>
    </div>
  );
}

export default Quantity;
