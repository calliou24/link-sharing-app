import { createContext, useCallback, useMemo, useState } from "react";

//hooks
import { useHandleConfigurationScreen } from "./useHandleConfigurationScreen";

//types
import { LinkEnum, LinkType } from "../../types/link";

//utils
import { handleGenerateDefaultLink } from "../../utils/link_functions";

//other context

//types
import {
  ConfigurationLinkScreenContextProviderPropsType,
  ConfigurationLinkScreenContextType,
  UpdatedLinkValuesType,
} from "./types";

//zustand
import { useLinksStore } from "../../store/useLinksStore";
import { useScreensStateStore } from "../../store/useScreensStateStore";

export const ConfigurationLinkScreenContext =
  createContext<ConfigurationLinkScreenContextType>(
    {} as ConfigurationLinkScreenContextType
  );
const defaultLinkConfiguration: LinkType = handleGenerateDefaultLink();

const ConfigurationLinkScreenContextProvider = ({
  children,
  linkToEdit,
}: ConfigurationLinkScreenContextProviderPropsType) => {
  const [linkConfiguration, setLinkConfiguration] = useState<LinkType>(
    linkToEdit ?? defaultLinkConfiguration
  );

  const { handleSetEditLink } = useLinksStore();
  const { handleCloseScreen } = useScreensStateStore();

  const handleCloseAndClearConfigurationLinkScreen = useCallback(() => {
    handleCloseScreen();
    handleSetEditLink(undefined);
    setLinkConfiguration(defaultLinkConfiguration);
  }, []);

  const { step, handleChangeStep, handleGoBack } = useHandleConfigurationScreen(
    {
      handleClose: handleCloseAndClearConfigurationLinkScreen,
    }
  );

  const isEditingMode = useMemo(() => linkToEdit?.id !== 0, [linkToEdit]);

  const handleUpdateLinkConfiguration = (
    updatedLinkValues: UpdatedLinkValuesType
  ) => {
    const updatedLinkConfiguration = { ...linkConfiguration };

    for (const { property, value } of updatedLinkValues) {
      switch (property) {
        case "title":
          updatedLinkConfiguration.title = value;
          break;
        case "url":
          updatedLinkConfiguration.url = value;
          break;
        case "type":
          updatedLinkConfiguration.type = value as LinkEnum;
          break;
        case "backgroundColor":
          updatedLinkConfiguration.backgroundColor = value;
          break;
        case "textColor":
          updatedLinkConfiguration.textColor = value;
          break;
        case "borderColor":
          updatedLinkConfiguration.borderColor = value;
          break;
        case "customIcon":
          updatedLinkConfiguration.customIcon = value;
          break;
        default:
          break;
      }
    }

    setLinkConfiguration(updatedLinkConfiguration);
  };

  return (
    <ConfigurationLinkScreenContext.Provider
      value={{
        isEditingMode,

        step,
        handleChangeStep,
        linkConfiguration,
        handleGoBack,
        handleUpdateLinkConfiguration,
        handleCloseAndClearConfigurationLinkScreen,
      }}
    >
      {children}
    </ConfigurationLinkScreenContext.Provider>
  );
};

export default ConfigurationLinkScreenContextProvider;
