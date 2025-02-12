import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useContext } from "react";

//components
import GoBackButton from "./Steps/GoBackButton";
import ContentTypeScreen from "./Steps/ContentTypeScreen";
import SetupLinkScreen from "./Steps/SetupLinkScreen";
import IconTypeScreen from "./Steps/IconTypeScreen";

//context
import { ConfigurationLinkScreenContext } from "../../context/ConfigurationLinkScreenContext/ConfigurationLinkScreenContext";

//types
import { StepsEnum } from "../../types/configuration-link";
import LinkConfigurationPreview from "./Steps/LinkConfigurationPreview";

// Animations for step transitions
const stepVariants = {
  initial: { opacity: 0, x: 50 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.3 } },
  exit: { opacity: 0, x: -50, transition: { duration: 0.3 } },
};

const TransitonWrapper = ({
  keyValue,
  children,
}: {
  keyValue: StepsEnum;
  children: React.ReactNode;
}) => (
  <motion.div
    key={keyValue}
    variants={stepVariants}
    initial="initial"
    animate="animate"
    exit="exit"
  >
    {children}
  </motion.div>
);

const ScreenByStep = () => {
  const { step } = useContext(ConfigurationLinkScreenContext);

  switch (step) {
    // case StepsEnum.CONTENT_TYPE_SCREEN:
    //   return (
    //     <TransitonWrapper keyValue={step}>
    //       <ContentTypeScreen />;
    //     </TransitonWrapper>
    //   );
    case StepsEnum.SETUP_LINK_SCREEN:
      return (
        <TransitonWrapper keyValue={step}>
          <SetupLinkScreen />;
        </TransitonWrapper>
      );
    case StepsEnum.ICON_TYPE_SCREEN:
      return (
        <TransitonWrapper keyValue={step}>
          <IconTypeScreen />;
        </TransitonWrapper>
      );
    case StepsEnum.LINK_CONFIGURATION_PREVIEW:
      return (
        <TransitonWrapper keyValue={step}>
          <LinkConfigurationPreview />;
        </TransitonWrapper>
      );
    default:
      return <></>;
  }
};

const ConfigurationLinkScreen = () => {
  const { step } = useContext(ConfigurationLinkScreenContext);

  return createPortal(
    <div className="fixed w-screen h-screen bg-white top-0 left-0 overflow-auto z-100">
      {step !== StepsEnum.CONTENT_TYPE_SCREEN && <GoBackButton />}

      <AnimatePresence mode="wait">
        <ScreenByStep />
      </AnimatePresence>
    </div>,
    document.body
  );
};

export default ConfigurationLinkScreen;
