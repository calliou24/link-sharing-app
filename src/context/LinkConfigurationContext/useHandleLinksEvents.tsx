import { useCallback, useState } from "react";
import { customizableLinksHardData, LinkType } from "../../types/link";
import { generateUniqueId } from "../../utils/unique_id";

export const useHandleLinksEvents = () => {
  const [configurationLinks, setConfigurationLinks] = useState<LinkType[]>(
    customizableLinksHardData
  );

  const [linkToEdit, setLinkToEdit] = useState<LinkType>();

  const handleSetEditLink = useCallback((link: LinkType) => {
    setLinkToEdit(link);
  }, []);

  const handleSetConfigurationLinks = useCallback((links: LinkType[]) => {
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

  const handleUpdateAllLinkData = useCallback(
    (link: LinkType) => {
      const linksWithNewLink: LinkType[] = configurationLinks?.map(
        (configLink) => (configLink?.id === link?.id ? link : configLink)
      );

      setConfigurationLinks(linksWithNewLink);
    },
    [configurationLinks]
  );

  return {
    linkToEdit,
    handleSetEditLink,

    configurationLinks,
    handleSetConfigurationLinks,

    //single link functions
    handleAddLink,
    handleDeleteLink,
    handleModifyLinkProperty,
    handleUpdateAllLinkData,
  };
};
