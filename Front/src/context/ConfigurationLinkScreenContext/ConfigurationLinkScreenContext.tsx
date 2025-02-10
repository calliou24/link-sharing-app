import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

//types
import { LinkEnum, LinkType } from "../../types/link";
import { StepsEnum } from "../../types/configuration-link";

//utils
import { handleGenerateDefaultLink } from "../../utils/link_functions";

//other context
import { LinkConfigurationContext } from "../LinkConfigurationContext/LinkConfigurationContext";

//types
import {
  ConfigurationLinkScreenContextProviderPropsType,
  ConfigurationLinkScreenContextType,
  handleUpdateLinkConfigurationType,
} from "./types";
import { useHandleConfigurationScreen } from "./useHandleConfigurationScreen";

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

  const { handleCloseConfigurationLinkScreen } = useContext(
    LinkConfigurationContext
  );

  const { step, handleChangeStep, handleGoback } = useHandleConfigurationScreen(
    {
      handleClose: handleCloseConfigurationLinkScreen,
    }
  );
  const isEditingMode = useMemo(() => linkToEdit !== undefined, [linkToEdit]);

  const handleUpdateLinkConfiguration = useCallback(
    ({ property, value }: handleUpdateLinkConfigurationType) => {
      let updatedLinkConfiguration = { ...linkConfiguration };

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
      }}
    >
      {children}
    </ConfigurationLinkScreenContext.Provider>
  );
};

export default ConfigurationLinkScreenContextProvider;
