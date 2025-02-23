//react
import { useRef } from "react";

//context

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
      <ConfigScreensContainer />
      <UserDataConfiguration />
      <LivePreview />
      <FloatingMenu />
    </section>
  );
};

export default ConfigurationLayout;
