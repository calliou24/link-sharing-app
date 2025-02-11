import { useCallback, useContext } from "react";

//styles
import { purpleGradientButton } from "../../../constants/styles";

//context
import { LinkConfigurationContext } from "../../../context/LinkConfigurationContext/LinkConfigurationContext";
import { ConfigurationLinkScreenContext } from "../../../context/ConfigurationLinkScreenContext/ConfigurationLinkScreenContext";

//components
import RGBAColorPicker from "../../GenericComponents/RGBAColorPicker";
import PreviewedLinkConfiguration from "../../LivePreview/LinkDataList/PreviewedLinkConfiguration";

const LinkConfigurationPreview = () => {
  const {
    linkConfiguration,
    handleUpdateLinkConfiguration,
    isEditingMode,
    handleCloseAndClearConfigurationLinkScreen,
  } = useContext(ConfigurationLinkScreenContext);

  const { handleAddLink, handleUpdateAllLinkData } = useContext(
    LinkConfigurationContext
  );

  const handleUpdateOrCreateLink = useCallback(() => {
    if (isEditingMode) {
      handleUpdateAllLinkData(linkConfiguration);
      handleCloseAndClearConfigurationLinkScreen();
      return;
    }

    handleAddLink(linkConfiguration);
    handleCloseAndClearConfigurationLinkScreen();
  }, [linkConfiguration]);

  return (
    <section className="flex flex-col items-center justify-center gap-10 h-screen w-screen ">
      <article className="flex flex-col gap-4 w-10/12 max-w-96 relative">
        <RGBAColorPicker
          color={linkConfiguration.backgroundColor}
          onChange={(color) => {
            handleUpdateLinkConfiguration({
              property: "backgroundColor",
              value: color,
            });
          }}
        />
        <PreviewedLinkConfiguration link={linkConfiguration} />
      </article>
      <button
        onClick={handleUpdateOrCreateLink}
        className={`${purpleGradientButton} font-semibold w-40 h-10 cursor-pointer`}
      >
        Finish
      </button>
    </section>
  );
};

export default LinkConfigurationPreview;
