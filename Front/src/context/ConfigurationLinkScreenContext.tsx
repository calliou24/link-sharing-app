import { createContext, useCallback, useContext, useState } from "react";

//types
import { LinkEnum, LinkType } from "../types/link";
import { StepsEnum } from "../types/configuration-link";

//utils
import { handleGenerateDefaultLink } from "../utils/link_functions";
import { LinkConfigurationContext } from "./LinkConfigurationContext";

type handleUpdateLinkConfigurationType = {
  property: string;
  value: string | LinkEnum;
};

type ConfigurationLinkScreenContextType = {
  step: StepsEnum;
  handleChangeStep: (newStep: StepsEnum) => void;

  linkConfiguration: LinkType;
  handleUpdateLinkConfiguration: ({
    property,
    value,
  }: handleUpdateLinkConfigurationType) => void;
  handleGoback: () => void;
};

type ConfigurationLinkScreenContextProviderPropsType = {
  children: React.ReactNode;
};

const defaultLinkConfiguration: LinkType = handleGenerateDefaultLink();

export const ConfigurationLinkScreenContext =
  createContext<ConfigurationLinkScreenContextType>({
    step: StepsEnum.CONTENT_TYPE_SCREEN,
    handleChangeStep: () => {},
    linkConfiguration: defaultLinkConfiguration,
    handleUpdateLinkConfiguration: () => {},
    handleGoback: () => {},
  });

const ConfigurationLinkScreenContextProvider = ({
  children,
}: ConfigurationLinkScreenContextProviderPropsType) => {
  const [step, setStep] = useState<StepsEnum>(StepsEnum.SETUP_LINK_SCREEN);

  const [linkConfiguration, setLinkConfiguration] = useState<LinkType>(
    defaultLinkConfiguration
  );

  const { handleCloseConfigurationLinkScreen } = useContext(
    LinkConfigurationContext
  );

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

  const handleChangeStep = useCallback((newStep: StepsEnum) => {
    setStep(newStep);
  }, []);

  const handleGoback = useCallback(() => {
    switch (step) {
      case StepsEnum.SETUP_LINK_SCREEN:
        handleCloseConfigurationLinkScreen();
        break;
      case StepsEnum.ICON_TYPE_SCREEN:
        handleChangeStep(StepsEnum.SETUP_LINK_SCREEN);
        break;
      case StepsEnum.LINK_CONFIGURATION_PREVIEW:
        handleChangeStep(StepsEnum.ICON_TYPE_SCREEN);
        break;
      default:
        break;
    }
  }, [step]);

  return (
    <ConfigurationLinkScreenContext.Provider
      value={{
        step,
        handleChangeStep,
        linkConfiguration,
        handleUpdateLinkConfiguration,
        handleGoback,
      }}
    >
      {children}
    </ConfigurationLinkScreenContext.Provider>
  );
};

export default ConfigurationLinkScreenContextProvider;
