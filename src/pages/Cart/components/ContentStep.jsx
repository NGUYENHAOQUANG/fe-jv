import { useContext } from "react";
import { StepperContext } from "../../../contexts/StepperProvider";
import Content from "../components/Content/Content";
import TableList from "../components/TableList/TableList";
import Checkout from "../components/Checkout/Checkout";
import QRpay from "../components/QRPay/QRpay";
import PaySuccess from "../components/PaySuccess/PaySuccess";

function ContentStep() {
  const { currentStep } = useContext(StepperContext);

  const handleChooseStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <>
            <TableList />
            <Content />
          </>
        );
      case 2:
        return (
          <>
            <Checkout />
          </>
        );
      case 3:
        return (
          <>
            <QRpay />
          </>
        );
      case 4:
        return (
          <>
            <PaySuccess />
          </>
        );
      default:
        return null;
    }
  };

  return <>{handleChooseStep()}</>;
}

export default ContentStep;
