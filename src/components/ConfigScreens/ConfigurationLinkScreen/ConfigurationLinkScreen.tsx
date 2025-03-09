import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useContext } from "react";

//components
import GoBackButton from "./Steps/GoBackButton";
import SetupLinkScreen from "./Steps/SetupLinkScreen";
import IconTypeScreen from "./Steps/IconTypeScreen";

//context
import { ConfigurationLinkScreenContext } from "../../../context/ConfigurationLinkScreenContext/ConfigurationLinkScreenContext";

//types
import { StepsEnum } from "../../../types/configuration-link";
import LinkConfigurationPreview from "./Steps/LinkConfigurationPreview";
import Modal from "../../GenericComponents/Modal";
import CloseIcon from "../../../assets/component-icons/CloseIcon";
import { useScreensStateStore } from "../../../store/useScreensStateStore";

const TransitonWrapper = ({
  keyValue,
  children,
}: {
  keyValue: StepsEnum;
  children: React.ReactNode;
}) => {
  const { handleCloseScreen } = useScreensStateStore();
  const { step, handleGoBack } = useContext(ConfigurationLinkScreenContext);
  return (
    <div
      key={keyValue}
      className="w-10/12 z-20 max-w-xl flex flex-col gap-4 items-center bg-white shadow-2xl rounded-xl p-5 relative"
    >
      <CloseIcon
        onClick={handleCloseScreen}
        className="w-5 h-5 absolute top-3 right-3 cursor-pointer text-neutral-500"
      />
      {/* {step !== StepsEnum.SETUP_LINK_SCREEN && (
        <GoBackButton handleGoBack={handleGoBack} />
      )} */}
      {children}
    </div>
  );
};

const ScreenByStep = () => {
  const { step } = useContext(ConfigurationLinkScreenContext);

  switch (step) {
    case StepsEnum.SETUP_LINK_SCREEN:
      return (
        <TransitonWrapper keyValue={step}>
          <SetupLinkScreen />
        </TransitonWrapper>
      );
    case StepsEnum.ICON_TYPE_SCREEN:
      return (
        <TransitonWrapper keyValue={step}>
          <IconTypeScreen />
        </TransitonWrapper>
      );
    case StepsEnum.LINK_CONFIGURATION_PREVIEW:
      return (
        <TransitonWrapper keyValue={step}>
          <LinkConfigurationPreview />
        </TransitonWrapper>
      );
    default:
      return <></>;
  }
};

const ConfigurationLinkScreen = () => {
  return (
    <Modal>
      <AnimatePresence mode="wait">
        <ScreenByStep />
      </AnimatePresence>
    </Modal>
  );
};

export default ConfigurationLinkScreen;
