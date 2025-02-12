import { LinkEnum, LinkType } from "../types/link";

export const handleGenerateDefaultLink = (): LinkType => {
  const generatedLink: LinkType = {
    id: 0,
    title: "",
    url: "",
    type: LinkEnum.OTHER,
    backgroundColor: "rgba(255, 255, 255, 1)",
  };
  return generatedLink;
};
