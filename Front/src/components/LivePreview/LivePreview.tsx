import { useContext } from "react";

//types
import { LinkType } from "../../types/link";

//components
import { Reorder } from "motion/react";
import ConfigurationLinkScreen from "../ConfigurationLinkScreen/ConfigurationLinkScreen";
import DeleteLink from "./DeleteLink";
import EditLink from "./EditLink";

//context
import { LinkConfigurationContext } from "../../context/LinkConfigurationContext/LinkConfigurationContext";
import ConfigurationLinkScreenContextProvider from "../../context/ConfigurationLinkScreenContext/ConfigurationLinkScreenContext";
import PreviewedLinkConfiguration from "./PreviewedLinkConfiguration";
import UserDataConfiguration from "./UserDataConfiguration/UserDataConfiguration";
import { ScreenStateContext } from "../../context/ScreensStateContext/ScreenStateContext";

const LivePreview = () => {
  const {
    linkToEdit,

    configurationLinks,
    handleSetConfigurationLinks,
  } = useContext(LinkConfigurationContext);

  const { showConfigurationLinkScreen } = useContext(ScreenStateContext);

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      {showConfigurationLinkScreen && (
        <ConfigurationLinkScreenContextProvider linkToEdit={linkToEdit}>
          <ConfigurationLinkScreen />
        </ConfigurationLinkScreenContextProvider>
      )}

      <UserDataConfiguration />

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
    </div>
  );
};

export default LivePreview;
