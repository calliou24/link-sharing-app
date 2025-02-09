import { useContext } from "react";

//types
import { LinkType } from "../../types/link";

//icons

//components
import { Reorder, motion } from "motion/react";
import SkeletonLoader from "../SkeletonLoader/SkeletonLoader";
import ConfigurationLinkScreen from "../ConfigurationLinkScreen/ConfigurationLinkScreen";

//context
import { LinkConfigurationContext } from "../../context/LinkConfigurationContext";
import ConfigurationLinkScreenContextProvider from "../../context/ConfigurationLinkScreenContext";
import PreviewedLinkConfiguration from "./PreviewedLinkConfiguration";

//icons
import TrashIcon from "../../assets/component-icons/TrashIcon";

const LivePreview = () => {
  const {
    showConfigurationLinkScreen,

    configurationLinks,
    handleSetConfigurationLinks,

    handleDeleteLink,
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
            whileHover="hover"
          >
            <PreviewedLinkConfiguration link={link} />
            <motion.div
              className=" relative flex items-center"
              initial={{
                opacity: 0,
                right: "0px",
              }}
              transition={{
                duration: 0.05,
              }}
              variants={{
                hover: {
                  opacity: 1,
                  right: "-0.5em",
                },
              }}
              onClick={() => handleDeleteLink(link.id)}
            >
              <TrashIcon className="w-5 h-5 cursor-pointer " />
            </motion.div>
          </Reorder.Item>
        ))}
      </Reorder.Group>
    </div>
  );
};

export default LivePreview;
