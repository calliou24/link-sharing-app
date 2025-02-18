//components
import { Reorder } from "motion/react";

//
import EditLink from "./EditLink";
import DeleteLink from "./DeleteLink";
import PreviewedLinkConfiguration from "./PreviewedLinkConfiguration";

//type
import { LinkType } from "../../../types/link";

//zustand
import { useLinksStore } from "../../../store/useLinksStore";
import { useCallback, useEffect } from "react";
import { api_getUserLinks } from "../../../api/api_links";
import Cookies from "universal-cookie";

const LinkDataList = () => {
  const { configurationLinks, handleUpdateConfigurationLinks } =
    useLinksStore();

  const handleGetUserLinks = useCallback(async () => {
    const cookies = new Cookies();
    const userId = cookies.get("userId");
    const getUserLinksRequest = await api_getUserLinks(userId);

    if ("success" in getUserLinksRequest) return;

    handleUpdateConfigurationLinks(getUserLinksRequest);
  }, []);

  useEffect(() => {
    if (configurationLinks) handleGetUserLinks();
  }, []);

  return (
    <Reorder.Group
      as="ul"
      axis="y"
      values={configurationLinks}
      onReorder={handleUpdateConfigurationLinks}
      className="flex flex-col gap-4 items-center mt-6 w-full "
    >
      {configurationLinks.map((link: LinkType) => (
        <Reorder.Item
          className={
            "h-11 w-10/12 max-w-96 relative flex items-center gap-1 text-neutral-500 cursor-grab"
          }
          key={link.id}
          value={link}
          whileTap={{ cursor: "grabbing" }}
        >
          <PreviewedLinkConfiguration link={link} />
          <div className="absolute right-[-3em] flex items-center gap-1">
            <EditLink link={link} />
            <DeleteLink linkId={link.id} />
          </div>
        </Reorder.Item>
      ))}
    </Reorder.Group>
  );
};

export default LinkDataList;
