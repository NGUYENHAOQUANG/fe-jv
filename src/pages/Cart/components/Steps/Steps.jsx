import React, { useContext } from "react";
import classNames from "classnames";
import styles from "./styles.module.scss";
import { StepperContext } from "../../../../contexts/StepperProvider";

function Steps({ total }) {
  const {
    container,
    stepContainer,
    stepItem,
    circleStep,
    contentStep,
    notification,
    activeStep,
    activeText,
    disabledStep,
  } = styles;

  const { currentStep, setCurrentStep } = useContext(StepperContext);

  const handleChooseStep = (value) => {
    if (value === 3 || value === 4) return; // ← CẤM CLICK
    setCurrentStep(Number(value));
  };

  const steps = [
    { id: 1, label: "Shopping Cart" },
    { id: 2, label: "Checkout" },
    { id: 3, label: "Order Status" },
  ];

  const current = Number(currentStep);

  return (
    <div className={container}>
      <div className={stepContainer}>
        {steps.map((step) => {
          const isActive = step.id <= current;
          const isDisabled = total === 0 && step.id !== 1;

          return (
            <div
              key={step.id}
              className={classNames(stepItem, {
                [disabledStep]: isDisabled,
              })}
              onClick={() => {
                if (!isDisabled && step.id !== 3 && current !== 3)
                  handleChooseStep(step.id);
              }}
            >
              <div
                className={classNames(circleStep, {
                  [activeStep]: isActive,
                })}
              >
                {step.id}
              </div>
              <p
                className={classNames(contentStep, {
                  [activeText]: isActive,
                })}
              >
                {step.label}
              </p>
            </div>
          );
        })}
      </div>

      <p className={notification}>
        You are out of time! Checkout now to avoid losing your order!
      </p>
    </div>
  );
}

export default Steps;
