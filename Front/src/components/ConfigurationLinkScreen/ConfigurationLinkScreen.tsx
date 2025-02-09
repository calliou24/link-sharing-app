import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useContext } from "react";

//components
import GoBackButton from "./Steps/GoBackButton";
import ContentTypeScreen from "./Steps/ContentTypeScreen";
import SetupLinkScreen from "./Steps/SetupLinkScreen";
import IconTypeScreen from "./Steps/IconTypeScreen";

//context
import { ConfigurationLinkScreenContext } from "../../context/ConfigurationLinkScreenContext";

//types
import { StepsEnum } from "../../types/configuration-link";

// Animations for step transitions
const stepVariants = {
  initial: { opacity: 0, x: 50 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.3 } },
  exit: { opacity: 0, x: -50, transition: { duration: 0.3 } },
};

const ConfigurationLinkScreen = () => {
  const { step } = useContext(ConfigurationLinkScreenContext);

  return createPortal(
    <div className="fixed w-screen h-screen bg-white top-0 left-0 overflow-auto">
      {step !== StepsEnum.CONTENT_TYPE_SCREEN && <GoBackButton />}

      <AnimatePresence mode="wait">
        {step === StepsEnum.CONTENT_TYPE_SCREEN && (
          <motion.div
            key="content"
            variants={stepVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <ContentTypeScreen />
          </motion.div>
        )}
        {step === StepsEnum.SETUP_LINK_SCREEN && (
          <motion.div
            key="setup"
            variants={stepVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <SetupLinkScreen />
          </motion.div>
        )}
        {step === StepsEnum.ICON_TYPE_SCREEN && (
          <motion.div
            key="icon"
            variants={stepVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <IconTypeScreen />
          </motion.div>
        )}
      </AnimatePresence>
    </div>,
    document.body
  );
};

export default ConfigurationLinkScreen;
