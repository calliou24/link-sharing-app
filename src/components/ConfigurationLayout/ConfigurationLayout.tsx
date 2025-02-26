//react

//context

//components
import FloatingMenu from "../FloatingMenu/FloatingMenu";
import LivePreview from "../LivePreview/LivePreview";
import UserDataConfiguration from "../LivePreview/UserDataConfiguration/UserDataConfiguration";
import ConfigScreensContainer from "../ConfigScreens/ConfigScreensContainer";
import BackgroundComponent from "../BackgroundComponent/BackgroundComponent";

//zustand
import { useScreensStateStore } from "../../store/useScreensStateStore";

const ConfigurationLayout = () => {
  const { showScreenConfig } = useScreensStateStore();
  return (
    <section className="flex flex-col items-center justify-center gap-4 bg-white w-screen h-screen">
      {showScreenConfig ? (
        <ConfigScreensContainer />
      ) : (
        <>
          <BackgroundComponent />
          <UserDataConfiguration />
          <LivePreview />
          <FloatingMenu />
        </>
      )}
    </section>
  );
};

export default ConfigurationLayout;
