//context
import { createContext, useCallback, useState } from "react";

//links
import { customizableLinksHardData, Link, LinkType } from "../types/link";

//utils
import { generateUniqueId } from "../utils/unique_id";

export type LinkConfigurationContextType = {
  configurationLinks: Link[];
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

const handleGenerateDefaultLink = (): Link => {
  const generatedLink: Link = {
    id: generateUniqueId(),
    title: "",
    url: "",
    type: LinkType.OTHER,
  };
  return generatedLink;
};

// Create the context outside the component
export const LinkConfigurationContext =
  createContext<LinkConfigurationContextType>(defaultLinkContextValues);

const LinkConfigurationContextProvider = ({
  children,
}: React.PropsWithChildren) => {
  const [configurationLinks, setConfigurationLinks] = useState<Link[]>(
    customizableLinksHardData
  );

  const handleSetConfigurationLinks = useCallback((links: any) => {
    setConfigurationLinks(links);
  }, []);

  const handleAddLink = useCallback(() => {
    const linksWithNewLink: Link[] = [...configurationLinks];

    const structuredNewLink: Link = handleGenerateDefaultLink();
    setConfigurationLinks([structuredNewLink, ...linksWithNewLink]);
  }, [configurationLinks]);

  const handleDeleteLink = useCallback(
    (linkId: number) => {
      if (linkId === undefined) return;

      const linksWithoutDeletedLink: Link[] = configurationLinks?.filter(
        (link: Link) => link?.id !== linkId
      );

      setConfigurationLinks(linksWithoutDeletedLink);
    },
    [configurationLinks]
  );

  const handleModifyLinkProperty = useCallback(
    (property: string, value: any, linkId: number) => {
      if (linkId === undefined || property === undefined || value === undefined)
        return;

      const linksWithModifiedLink: Link[] = [];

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
