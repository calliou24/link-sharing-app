import { useLinksStore } from "../store/useLinksStore";
import { LinkEnum, LinkType } from "../types/link";

export const handleGenerateDefaultLink = (): LinkType => {
  const linkListSize = useLinksStore.getState().configurationLinks.length;

  const generatedLink: LinkType = {
    id: 0,
    title: "",
    url: "",
    number: linkListSize,
    type: LinkEnum.OTHER,
    backgroundColor: "#FFFFFF",
    textColor: "#000000",
    borderColor: "#00000000",
    customIcon: "",
  };
  return generatedLink;
};
