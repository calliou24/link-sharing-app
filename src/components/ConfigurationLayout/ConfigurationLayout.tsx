//react
import { useRef } from "react";

//context
import ScreenStateContextProvider from "../../context/ScreensStateContext/ScreenStateContext";

//components
import FloatingMenu from "../FloatingMenu/FloatingMenu";
import LivePreview from "../LivePreview/LivePreview";
import UserDataConfiguration from "../LivePreview/UserDataConfiguration/UserDataConfiguration";
import ConfigScreensContainer from "../ConfigScreens/ConfigScreensContainer";

const ConfigurationLayout = () => {
  const containerRef = useRef(null);
  return (
    <section
      ref={containerRef}
      className="flex flex-col items-center justify-center gap-4 bg-white w-screen h-screen "
    >
      <ScreenStateContextProvider>
        <ConfigScreensContainer />
        <UserDataConfiguration />
        <LivePreview />
        <FloatingMenu />
      </ScreenStateContextProvider>
    </section>
  );
};

export default ConfigurationLayout;
