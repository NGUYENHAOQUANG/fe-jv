import { useState, createContext } from "react";

export const StepperContext = createContext();

export const StepperProvider = ({ children }) => {
  const [currentStep, setCurrentStep] = useState(1);
  return (
    <StepperContext.Provider value={{ currentStep, setCurrentStep }}>
      {children}
    </StepperContext.Provider>
  );
};
