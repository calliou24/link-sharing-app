import { StepsEnum } from "../../types/configuration-link";
import { LinkEnum, LinkType } from "../../types/link";

export type handleUpdateLinkConfigurationType = {
  property: string;
  value: string | LinkEnum;
};

export type ConfigurationLinkScreenContextType = {
  step: StepsEnum;
  handleChangeStep: (newStep: StepsEnum) => void;
  handleGoBack: () => void;

  isEditingMode: boolean;

  linkConfiguration: LinkType;
  handleUpdateLinkConfiguration: ({
    property,
    value,
  }: handleUpdateLinkConfigurationType) => void;
  handleCloseAndClearConfigurationLinkScreen: () => void;
};

export type ConfigurationLinkScreenContextProviderPropsType = {
  children: React.ReactNode;
  linkToEdit?: LinkType;
};
