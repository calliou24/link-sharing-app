import { createContext, useCallback, useState } from "react";

//types
import { LinkEnum, LinkType } from "../types/link";
import { StepsEnum } from "../types/configuration-link";

//utils
import { handleGenerateDefaultLink } from "../utils/link_functions";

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
  });

const ConfigurationLinkScreenContextProvider = ({
  children,
}: ConfigurationLinkScreenContextProviderPropsType) => {
  const [step, setStep] = useState<StepsEnum>(StepsEnum.CONTENT_TYPE_SCREEN);

  const [linkConfiguration, setLinkConfiguration] = useState<LinkType>(
    defaultLinkConfiguration
  );

  const handleUpdateLinkConfiguration = useCallback(
    ({ property, value }: handleUpdateLinkConfigurationType) => {
      let updatedLinkConfiguration = linkConfiguration;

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

  return (
    <ConfigurationLinkScreenContext.Provider
      value={{
        step,
        handleChangeStep,
        linkConfiguration,
        handleUpdateLinkConfiguration,
      }}
    >
      {children}
    </ConfigurationLinkScreenContext.Provider>
  );
};

export default ConfigurationLinkScreenContextProvider;
