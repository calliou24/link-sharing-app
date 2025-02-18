import { useContext } from "react";

//types

//components
import LinkDataList from "./LinkDataList/LinkDataList";
import ConfigurationLinkScreen from "../ConfigurationLinkScreen/ConfigurationLinkScreen";

//context
import { ScreenStateContext } from "../../context/ScreensStateContext/ScreenStateContext";
import ConfigurationLinkScreenContextProvider from "../../context/ConfigurationLinkScreenContext/ConfigurationLinkScreenContext";
import { useLinksStore } from "../../store/useLinksStore";

const LivePreview = () => {
  const { linkToEdit } = useLinksStore();
  const { showConfigurationLinkScreen } = useContext(ScreenStateContext);

  return (
    <article className="flex flex-col justify-center gap-4 w-full">
      {showConfigurationLinkScreen && (
        <ConfigurationLinkScreenContextProvider linkToEdit={linkToEdit}>
          <ConfigurationLinkScreen />
        </ConfigurationLinkScreenContextProvider>
      )}

      <LinkDataList />
    </article>
  );
};

export default LivePreview;
