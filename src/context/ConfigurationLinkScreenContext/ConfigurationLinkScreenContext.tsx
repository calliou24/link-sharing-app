import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

//hooks
import { useHandleConfigurationScreen } from "./useHandleConfigurationScreen";

//types
import { LinkEnum, LinkType } from "../../types/link";

//utils
import { handleGenerateDefaultLink } from "../../utils/link_functions";

//other context
import { ScreenStateContext } from "../ScreensStateContext/ScreenStateContext";

//types
import {
  ConfigurationLinkScreenContextProviderPropsType,
  ConfigurationLinkScreenContextType,
  handleUpdateLinkConfigurationType,
} from "./types";
import { LinkConfigurationContext } from "../LinkConfigurationContext/LinkConfigurationContext";

const defaultLinkConfiguration: LinkType = handleGenerateDefaultLink();

export const ConfigurationLinkScreenContext =
  createContext<ConfigurationLinkScreenContextType>(
    {} as ConfigurationLinkScreenContextType
  );

const ConfigurationLinkScreenContextProvider = ({
  children,
  linkToEdit,
}: ConfigurationLinkScreenContextProviderPropsType) => {
  const [linkConfiguration, setLinkConfiguration] = useState<LinkType>(
    linkToEdit ?? defaultLinkConfiguration
  );

  const { handleSetEditLink } = useContext(LinkConfigurationContext);
  const { handleCloseConfigurationLinkScreen } = useContext(ScreenStateContext);

  const handleCloseAndClearConfigurationLinkScreen = useCallback(() => {
    handleCloseConfigurationLinkScreen();
    handleSetEditLink(defaultLinkConfiguration);
    setLinkConfiguration(defaultLinkConfiguration);
  }, []);

  const { step, handleChangeStep, handleGoback } = useHandleConfigurationScreen(
    {
      handleClose: handleCloseAndClearConfigurationLinkScreen,
    }
  );

  const isEditingMode = useMemo(() => linkToEdit?.id !== 0, [linkToEdit]);

  const handleUpdateLinkConfiguration = useCallback(
    ({ property, value }: handleUpdateLinkConfigurationType) => {
      const updatedLinkConfiguration = { ...linkConfiguration };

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
        default:
          break;
      }

      setLinkConfiguration(updatedLinkConfiguration);
    },
    [linkConfiguration]
  );

  return (
    <ConfigurationLinkScreenContext.Provider
      value={{
        isEditingMode,

        step,
        handleChangeStep,
        linkConfiguration,
        handleGoback,
        handleUpdateLinkConfiguration,
        handleCloseAndClearConfigurationLinkScreen,
      }}
    >
      {children}
    </ConfigurationLinkScreenContext.Provider>
  );
};

export default ConfigurationLinkScreenContextProvider;
