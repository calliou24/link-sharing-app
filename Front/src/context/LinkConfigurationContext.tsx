//context
import { createContext, useCallback, useState } from "react";

//links
import { customizableLinksHardData, LinkType, LinkEnum } from "../types/link";

//utils
import { generateUniqueId } from "../utils/unique_id";
import { handleGenerateDefaultLink } from "../utils/link_functions";

export type LinkConfigurationContextType = {
  configurationLinks: LinkType[];
  handleSetConfigurationLinks: (links: any) => void;
  handleAddLink: () => void;
  handleDeleteLink: (linkId: number) => void;
  handleModifyLinkProperty: (
    property: string,
    value: any,
    linkId: number
  ) => void;
};

const defaultLinkContextValues: LinkConfigurationContextType = {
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
  const [configurationLinks, setConfigurationLinks] = useState<LinkType[]>(
    customizableLinksHardData
  );

  const handleSetConfigurationLinks = useCallback((links: any) => {
    setConfigurationLinks(links);
  }, []);

  const handleAddLink = useCallback(() => {
    const linksWithNewLink: LinkType[] = [...configurationLinks];

    const structuredNewLink: LinkType = handleGenerateDefaultLink();
    setConfigurationLinks([structuredNewLink, ...linksWithNewLink]);
  }, [configurationLinks]);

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

  return (
    <LinkConfigurationContext.Provider
      value={{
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
