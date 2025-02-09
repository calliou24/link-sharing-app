//context
import { createContext, useCallback, useState } from "react";

//links
import { customizableLinksHardData, LinkType } from "../types/link";
import { generateUniqueId } from "../utils/unique_id";

//utils

export type LinkConfigurationContextType = {
  showConfigurationLinkScreen: boolean;
  handleShowConfigurationLinkScreen: () => void;
  handleCloseConfigurationLinkScreen: () => void;
  configurationLinks: LinkType[];
  handleSetConfigurationLinks: (links: any) => void;
  handleAddLink: (link: LinkType) => void;
  handleDeleteLink: (linkId: number) => void;
  handleModifyLinkProperty: (
    property: string,
    value: any,
    linkId: number
  ) => void;
};

const defaultLinkContextValues: LinkConfigurationContextType = {
  showConfigurationLinkScreen: false,
  handleShowConfigurationLinkScreen: () => {},
  handleCloseConfigurationLinkScreen: () => {},

  configurationLinks: [],
  handleSetConfigurationLinks: () => {},
  handleAddLink: () => {},
  handleDeleteLink: () => {},
  handleModifyLinkProperty: () => {},
};

// Create the context outside the component
export const LinkConfigurationContext =
  createContext<LinkConfigurationContextType>(defaultLinkContextValues);

const LinkConfigurationContextProvider = ({
  children,
}: React.PropsWithChildren) => {
  const [showConfigurationLinkScreen, setShowConfigurationLinkScreen] =
    useState<boolean>(false);
  const [configurationLinks, setConfigurationLinks] = useState<LinkType[]>(
    customizableLinksHardData
  );

  const handleSetConfigurationLinks = useCallback((links: any) => {
    setConfigurationLinks(links);
  }, []);

  const handleAddLink = useCallback(
    (link: LinkType) => {
      const linksWithNewLink: LinkType[] = [...configurationLinks];

      const structuredNewLink: LinkType = {
        ...link,
        id: generateUniqueId(),
      };

      setConfigurationLinks([structuredNewLink, ...linksWithNewLink]);
    },
    [configurationLinks]
  );

  const handleDeleteLink = useCallback(
    (linkId: number) => {
      if (linkId === undefined) return;

      const linksWithoutDeletedLink: LinkType[] = configurationLinks?.filter(
        (link: LinkType) => link?.id !== linkId
      );

      setConfigurationLinks(linksWithoutDeletedLink);
    },
    [configurationLinks]
  );

  const handleModifyLinkProperty = useCallback(
    (property: string, value: any, linkId: number) => {
      if (linkId === undefined || property === undefined || value === undefined)
        return;

      const linksWithModifiedLink: LinkType[] = [];

      for (const link of configurationLinks) {
        if (link?.id != linkId) {
          linksWithModifiedLink.push(link);
          continue;
        }

        //validateLinkProperty(proerty,value) -> if its not valid return inmediately
        const validatatedLink = {
          ...link,
          [property]: value,
        };
        linksWithModifiedLink.push(validatatedLink);
      }

      setConfigurationLinks(linksWithModifiedLink);
    },
    [configurationLinks]
  );

  const handleShowConfigurationLinkScreen = useCallback(() => {
    setShowConfigurationLinkScreen(true);
  }, []);

  const handleCloseConfigurationLinkScreen = useCallback(() => {
    setShowConfigurationLinkScreen(false);
  }, []);

  return (
    <LinkConfigurationContext.Provider
      value={{
        showConfigurationLinkScreen,
        handleShowConfigurationLinkScreen,
        handleCloseConfigurationLinkScreen,

        configurationLinks,
        handleSetConfigurationLinks,
        handleAddLink,
        handleDeleteLink,
        handleModifyLinkProperty,
      }}
    >
      {children}
    </LinkConfigurationContext.Provider>
  );
};

export default LinkConfigurationContextProvider;
