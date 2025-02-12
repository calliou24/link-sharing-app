//react
import { useRef } from "react";

//context
import LinkConfigurationContextProvider from "../../context/LinkConfigurationContext/LinkConfigurationContext";
import ScreenStateContextProvider from "../../context/ScreensStateContext/ScreenStateContext";

//components
import FloatingMenu from "../FloatingMenu/FloatingMenu";
import LivePreview from "../LivePreview/LivePreview";
import UserDataConfiguration from "../LivePreview/UserDataConfiguration/UserDataConfiguration";

const ConfigurationLayout = () => {
  const containerRef = useRef(null);
  return (
    <section
      ref={containerRef}
      className="flex flex-col items-center justify-center gap-4 bg-white w-screen h-screen "
    >
      <ScreenStateContextProvider>
        <UserDataConfiguration />
        <LinkConfigurationContextProvider>
          <LivePreview />
        </LinkConfigurationContextProvider>

        <FloatingMenu />
      </ScreenStateContextProvider>
    </section>
  );
};

export default ConfigurationLayout;
