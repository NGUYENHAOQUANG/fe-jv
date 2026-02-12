import React from "react";
import styles from "./styles.module.scss";
import useScrollTimeLine from "../../../../hooks/useScrollTimeLine";
import classNames from "classnames";

function TimeLine() {
  const {
    container,
    title,
    subTitle,
    line,
    lineBefore,
    boxNode,
    node,
    nodeActive,
    arrowleft,
    arrowright,
    dateActive,
    dateL,
    dateR,
    year,
    description,
    historyBoxL,
    historyBoxR,
    historyBoxActive,
    // Class mới
    timelineContent,
    row,
    colLeft,
    colRight,
    divider,
  } = styles;
  const { translateY } = useScrollTimeLine();

  return (
    <div className={container}>
      <div className={title}>Xstore Big Moments - 1975</div>
      <p className={subTitle}>
        From a humble family workshop to a global fashion destination, our
        history is built on passion, craftsmanship, and a commitment to style.
      </p>

      <div style={{ position: "relative" }}>
        {/* LINE & NODES */}
        <div className={line}>
          <div
            className={lineBefore}
            style={{
              height: `${translateY}px`,
              transition: "height 0.3s ease-out",
            }}
          ></div>
          <div className={boxNode}>
            <div
              className={classNames(node, { [nodeActive]: translateY > 0 })}
            ></div>
            <div
              className={classNames(node, { [nodeActive]: translateY > 220 })}
            ></div>
            <div
              className={classNames(node, { [nodeActive]: translateY > 420 })}
            ></div>
            <div
              className={classNames(node, { [nodeActive]: translateY > 620 })}
            ></div>
          </div>
        </div>

        {/* CONTENT */}
        <div className={timelineContent}>
          {/* Row 1 */}
          <div className={row}>
            <div className={colLeft}>
              <div
                className={classNames(historyBoxL, {
                  [historyBoxActive]: translateY > 0,
                })}
              >
                <strong className={year}>1975</strong>
                <p className={description}>
                  Founded in Milan with a vision for premium quality
                  craftsmanship.
                </p>
                <div className={arrowleft}></div>
              </div>
            </div>
            <div className={colRight}>
              <div
                className={classNames(dateR, { [dateActive]: translateY > 0 })}
              >
                9 July 2022
              </div>
            </div>
          </div>

          {/* Row 2 */}
          <div className={row}>
            <div className={colLeft}>
              <div
                className={classNames(dateL, {
                  [dateActive]: translateY > 220,
                })}
              >
                9 July 2022
              </div>
            </div>
            <div className={colRight}>
              <div
                className={classNames(historyBoxR, {
                  [historyBoxActive]: translateY > 220,
                })}
              >
                <strong className={year}>1980</strong>
                <p className={description}>
                  Opened our first flagship store in the Fashion District.
                </p>
                <div className={arrowright}></div>
              </div>
            </div>
          </div>

          {/* Row 3 */}
          <div className={row}>
            <div className={colLeft}>
              <div
                className={classNames(historyBoxL, {
                  [historyBoxActive]: translateY > 420,
                })}
              >
                <strong className={year}>2000</strong>
                <p className={description}>
                  Expanded globally with our first online e-commerce platform.
                </p>
                <div className={arrowleft}></div>
              </div>
            </div>
            <div className={colRight}>
              <div
                className={classNames(dateR, {
                  [dateActive]: translateY > 420,
                })}
              >
                9 July 2022
              </div>
            </div>
          </div>

          {/* Row 4 */}
          <div className={row}>
            <div className={colLeft}>
              <div
                className={classNames(dateL, {
                  [dateActive]: translateY > 620,
                })}
              >
                9 July 2022
              </div>
            </div>
            <div className={colRight}>
              <div
                className={classNames(historyBoxR, {
                  [historyBoxActive]: translateY > 620,
                })}
              >
                <strong className={year}>2023</strong>
                <p className={description}>
                  Expanded globally with our first online e-commerce platform.
                </p>
                <div className={arrowright}></div>
              </div>
            </div>
          </div>
        </div>

        <hr className={divider} />
      </div>
    </div>
  );
}

export default TimeLine;
