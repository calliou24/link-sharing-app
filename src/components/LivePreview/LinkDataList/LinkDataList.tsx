import { useCallback } from "react";
//components
import { Reorder } from "motion/react";

//
import EditLink from "./EditLink";
import DeleteLink from "./DeleteLink";
import PreviewedLinkConfiguration from "./PreviewedLinkConfiguration";

//type
import { LinkType } from "../../../types/link";

//zustand
import { useUserStore } from "../../../store/useUserStore";
import { useLinksStore } from "../../../store/useLinksStore";

//api
import { api_updateUserLinksOrder } from "../../../api/api_links";
import { userLinkStyleStore } from "../../../store/useLinkStyleStore,";

//cookies

const LinkDataList = () => {
  const { user } = useUserStore();
  const { handleFetchUserLinkStyle } = userLinkStyleStore();

  const {
    configurationLinks,
    handleFetchUserLinks,
    handleUpdateConfigurationLinks,
  } = useLinksStore();

  handleFetchUserLinks();
  handleFetchUserLinkStyle();

  const handleUpdateUserLinksOrder = useCallback(
    async (updatedLinklist: LinkType[]) => {
      handleUpdateConfigurationLinks(updatedLinklist);
      const linksOrder = updatedLinklist.map((link, index) => ({
        linkId: link.id,
        number: index + 1,
      }));

      if (!linksOrder) return;

      await api_updateUserLinksOrder({
        userId: user.id,
        linksOrder,
      });
    },
    [user.id]
  );

  return (
    <Reorder.Group
      as="ul"
      axis="y"
      values={configurationLinks}
      onReorder={handleUpdateUserLinksOrder}
      className="flex flex-col gap-7 items-center mt-6 w-full "
    >
      {configurationLinks.map((link: LinkType) => (
        <Reorder.Item
          className={
            "h-11 w-9/12 relative flex items-center text-neutral-500 cursor-grab"
          }
          style={{
            maxWidth: 500,
          }}
          key={link.number}
          value={link}
          whileTap={{ cursor: "grabbing" }}
        >
          <PreviewedLinkConfiguration link={link} />
          <div className="absolute right-[-2em] flex flex-col items-center gap-1 z-10">
            <EditLink link={link} />
            <DeleteLink linkId={link.id} />
          </div>
        </Reorder.Item>
      ))}
    </Reorder.Group>
  );
};

export default LinkDataList;
