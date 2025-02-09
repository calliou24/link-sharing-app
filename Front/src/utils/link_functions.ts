import { LinkEnum, LinkType } from "../types/link";
import { generateUniqueId } from "./unique_id";

export const handleGenerateDefaultLink = (): LinkType => {
  const generatedLink: LinkType = {
    id: generateUniqueId(),
    title: "Youtube",
    url: "http://www.youtube.com/",
    type: LinkEnum.YOUTUBE,
    backgroundColor: "rgba(255, 255, 255, 0.5)",
  };
  return generatedLink;
};
