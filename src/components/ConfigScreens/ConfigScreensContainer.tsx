import { useContext } from "react";
import ConfigurationUserScreen from "./ConfigurationUserScreen/ConfigurationUserScreen";
import { ScreenStateContext } from "../../context/ScreensStateContext/ScreenStateContext";
import ConfigurationLinkScreenContextProvider from "../../context/ConfigurationLinkScreenContext/ConfigurationLinkScreenContext";
import ConfigurationLinkScreen from "./ConfigurationLinkScreen/ConfigurationLinkScreen";
import { useLinksStore } from "../../store/useLinksStore";

export default function ConfigScreensContainer() {
  const { linkToEdit } = useLinksStore();
  const { showConfigurationUserScreen, showConfigurationLinkScreen } =
    useContext(ScreenStateContext);

  return (
    <div>
      {showConfigurationLinkScreen && (
        <ConfigurationLinkScreenContextProvider linkToEdit={linkToEdit}>
          <ConfigurationLinkScreen />
        </ConfigurationLinkScreenContextProvider>
      )}

      {showConfigurationUserScreen && <ConfigurationUserScreen />}
    </div>
  );
}
