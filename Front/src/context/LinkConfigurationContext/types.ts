import { LinkType } from "../../types/link";

export type LinkConfigurationContextType = {
  showConfigurationLinkScreen: boolean;
  handleShowConfigurationLinkScreen: () => void;
  handleCloseConfigurationLinkScreen: () => void;

  //
  configurationLinks: LinkType[];
  handleSetConfigurationLinks: (links: any) => void;

  //link to edit
  linkToEdit?: LinkType;
  handleSetEditLink: (link: LinkType) => void;

  //single link functions
  handleAddLink: (link: LinkType) => void;
  handleDeleteLink: (linkId: number) => void;
  handleModifyLinkProperty: (
    property: string,
    value: any,
    linkId: number
  ) => void;
  handleUpdateAllLinkData: (link: LinkType) => void;
};
