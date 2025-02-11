import { useContext } from "react";

//components
import { Reorder } from "motion/react";
import { LinkConfigurationContext } from "../../../context/LinkConfigurationContext/LinkConfigurationContext";

//
import EditLink from "./EditLink";
import DeleteLink from "./DeleteLink";
import PreviewedLinkConfiguration from "./PreviewedLinkConfiguration";

//type
import { LinkType } from "../../../types/link";

const LinkDataList = () => {
  const { configurationLinks, handleSetConfigurationLinks } = useContext(
    LinkConfigurationContext
  );

  return (
    <Reorder.Group
      as="ul"
      axis="y"
      values={configurationLinks}
      onReorder={handleSetConfigurationLinks}
      className="flex flex-col gap-4 items-center mt-6 w-full "
    >
      {configurationLinks.map((link: LinkType) => (
        <Reorder.Item
          className={
            "h-11 w-10/12 max-w-96 relative flex items-center text-neutral-500 cursor-grab"
          }
          key={link.id}
          value={link}
          whileTap={{ cursor: "grabbing" }}
        >
          <PreviewedLinkConfiguration link={link} />
          <EditLink link={link} />
          <DeleteLink linkId={link.id} />
        </Reorder.Item>
      ))}
    </Reorder.Group>
  );
};

export default LinkDataList;
