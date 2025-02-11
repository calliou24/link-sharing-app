import { useContext } from "react";

//types
import { LinkType } from "../../types/link";

//components
import { Reorder } from "motion/react";
import ConfigurationLinkScreen from "../ConfigurationLinkScreen/ConfigurationLinkScreen";
import DeleteLink from "./LinkDataList/DeleteLink";
import EditLink from "./LinkDataList/EditLink";

//context
import { LinkConfigurationContext } from "../../context/LinkConfigurationContext/LinkConfigurationContext";
import ConfigurationLinkScreenContextProvider from "../../context/ConfigurationLinkScreenContext/ConfigurationLinkScreenContext";
import PreviewedLinkConfiguration from "./LinkDataList/PreviewedLinkConfiguration";
import UserDataConfiguration from "./UserDataConfiguration/UserDataConfiguration";
import { ScreenStateContext } from "../../context/ScreensStateContext/ScreenStateContext";
import LinkDataList from "./LinkDataList/LinkDataList";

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

      <LinkDataList />
    </div>
  );
};

export default LivePreview;
