import { LinkEnum, LinkType } from "../types/link";
import { generateUniqueId } from "./unique_id";

export const handleGenerateDefaultLink = (): LinkType => {
  const generatedLink: LinkType = {
    id: generateUniqueId(),
    title: "",
    url: "",
    type: LinkEnum.OTHER,
    backgroundColor: "rgba(255, 255, 255, 1)",
  };
  return generatedLink;
};
