//react
import { createPortal } from "react-dom";

//components
import ContentTypeScreen from "./Steps/ContentTypeScreen";
import SetupLinkScreen from "./Steps/SetupLinkScreen";
import IconTypeScreen from "./Steps/IconTypeScreen";
import { ConfigurationLinkScreenContext } from "../../context/ConfigurationLinkScreenContext";
import { useContext } from "react";
import { StepsEnum } from "../../types/configuration-link";

const ConfigurationLinkScreen = () => {
  const { step } = useContext(ConfigurationLinkScreenContext);

  return createPortal(
    <div className="fixed w-screen h-screen bg-white top-0 left-0 overflow-auto">
      {step === StepsEnum.CONTENT_TYPE_SCREEN && <ContentTypeScreen />}
      {step === StepsEnum.SETUP_LINK_SCREEN && <SetupLinkScreen />}
      {step === StepsEnum.ICON_TYPE_SCREEN && <IconTypeScreen />}
    </div>,
    document.body
  );
};

export default ConfigurationLinkScreen;
