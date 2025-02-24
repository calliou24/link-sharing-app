//components
import ConfigurationUserScreen from "./ConfigurationUserScreen/ConfigurationUserScreen";
import ConfigurationLinkScreenContextProvider from "../../context/ConfigurationLinkScreenContext/ConfigurationLinkScreenContext";
import ConfigurationLinkScreen from "./ConfigurationLinkScreen/ConfigurationLinkScreen";

//zustand
import { useLinksStore } from "../../store/useLinksStore";
import { useScreensStateStore } from "../../store/useScreensStateStore";

//types
import { ScreenStateEnum } from "../../types/screens";
import ConfigurationBackgroundScreen from "./ConfigurationBackgroundScreen/ConfigurationBackgroundScreen";

export default function ConfigScreensContainer() {
  const { linkToEdit } = useLinksStore();
  const { showScreenConfig, currentShownScreen } = useScreensStateStore();

  return (
    <div>
      {showScreenConfig &&
        currentShownScreen === ScreenStateEnum.LINK_SCREEN_KEY && (
          <ConfigurationLinkScreenContextProvider linkToEdit={linkToEdit}>
            <ConfigurationLinkScreen />
          </ConfigurationLinkScreenContextProvider>
        )}

      {showScreenConfig &&
        currentShownScreen === ScreenStateEnum.USER_SCREEN_KEY && (
          <ConfigurationUserScreen />
        )}
      {showScreenConfig &&
        currentShownScreen === ScreenStateEnum.BACKGROUND_SCREEN_KEY && (
          <ConfigurationBackgroundScreen />
        )}
    </div>
  );
}
