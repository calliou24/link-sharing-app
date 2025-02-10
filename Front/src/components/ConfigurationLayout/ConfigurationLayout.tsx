//react
import { useRef } from "react";

//context
import LinkConfigurationContextProvider from "../../context/LinkConfigurationContext/LinkConfigurationContext";

//components
import LinksConfiguration from "../LinksConfiguration/LinksConfiguration";
import FloatingMenu from "../FloatingMenu/FloatingMenu";

const ConfigurationLayout = () => {
  const containerRef = useRef(null);
  return (
    <section
      ref={containerRef}
      className="grid grid-cols-2 bg-neutral-50 w-screen h-screen "
    >
      <LinkConfigurationContextProvider>
        <LinksConfiguration />

        <FloatingMenu />
      </LinkConfigurationContextProvider>
    </section>
  );
};

export default ConfigurationLayout;
