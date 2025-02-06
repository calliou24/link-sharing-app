import { Link } from "../../types/link";

//icons
import SkeletonLoader from "../SkeletonLoader/SkeletonLoader";
import { Reorder } from "motion/react";
import PreviewedLink from "./PreviewedLink";
import { useContext } from "react";
import { LinkConfigurationContext } from "../../context/LinkConfigurationContext";
import DragHandleIcon from "../../assets/component-icons/DragHandleIcon";
import AddLinkButton from "../LinksConfiguration/AddLinkButton/AddLinkButton";

const LivePreview = () => {
  const { configurationLinks, handleSetConfigurationLinks, handleAddLink } =
    useContext(LinkConfigurationContext);

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <SkeletonLoader className="w-28 h-28 rounded-full " />
      <SkeletonLoader className="w-44 h-7 rounded-3xl" />
      <SkeletonLoader className="w-24 h-6 rounded-3xl" />

      <Reorder.Group
        as="ul"
        axis="y"
        values={configurationLinks}
        onReorder={handleSetConfigurationLinks}
        className="grid gap-4 mt-6"
      >
        <AddLinkButton
          onClick={() => handleAddLink()}
          style={{ position: "relative", left: "5%", width: "90%" }}
        />
        {configurationLinks.map((link: Link) => (
          <Reorder.Item
            className={
              "h-11 w-96 relative left-[-5%] cursor-grabbing flex items-center text-neutral-500"
            }
            key={link.id}
            value={link}
          >
            <DragHandleIcon className="w-6 h-6 left-2 relative" />
            <PreviewedLink link={link} />
          </Reorder.Item>
        ))}
      </Reorder.Group>
    </div>
  );
};

export default LivePreview;
