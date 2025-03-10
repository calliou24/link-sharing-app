import { useCallback } from "react";
//components
import PreviewedLinkConfiguration from "../LivePreview/LinkDataList/PreviewedLinkConfiguration";
import { LinkType } from "../../types/link";
import { useLinksStore } from "../../store/useLinksStore";
import { useUserStore } from "../../store/useUserStore";
import { userLinkStyleStore } from "../../store/useLinkStyleStore,";

//

//type

//zustand

//api

//cookies

const PublishedLinkList = () => {
  const { user } = useUserStore();
  const { handleFetchUserLinkStylePublished } = userLinkStyleStore();

  const { configurationLinks, handleFetchUserLinksPublished } = useLinksStore();

  handleFetchUserLinksPublished(user.id);
  handleFetchUserLinkStylePublished(user.id);

  return (
    <ul className="flex flex-col gap-7 items-center mt-6 w-full ">
      {configurationLinks.map((link: LinkType) => (
        <li
          className={
            "h-11 w-10/12 relative flex items-center gap-1 text-neutral-500 cursor-pointer"
          }
          style={{
            maxWidth: 500,
          }}
          key={link.number}
        >
          <PreviewedLinkConfiguration link={link} />
        </li>
      ))}
    </ul>
  );
};

export default PublishedLinkList;
