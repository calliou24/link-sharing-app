import { useContext } from "react";

//types
import { LinkType } from "../../types/link";

//icons
import DragHandleIcon from "../../assets/component-icons/DragHandleIcon";

//components
import { Reorder } from "motion/react";
import PreviewedLink from "./PreviewedLink";
import SkeletonLoader from "../SkeletonLoader/SkeletonLoader";
import ConfigurationLinkScreen from "../ConfigurationLinkScreen/ConfigurationLinkScreen";

//context
import { LinkConfigurationContext } from "../../context/LinkConfigurationContext";
import ConfigurationLinkScreenContextProvider from "../../context/ConfigurationLinkScreenContext";

const LivePreview = () => {
  const {
    showConfigurationLinkScreen,

    configurationLinks,
    handleSetConfigurationLinks,
  } = useContext(LinkConfigurationContext);

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      {showConfigurationLinkScreen && (
        <ConfigurationLinkScreenContextProvider>
          <ConfigurationLinkScreen />
        </ConfigurationLinkScreenContextProvider>
      )}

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
        {configurationLinks.map((link: LinkType) => (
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
