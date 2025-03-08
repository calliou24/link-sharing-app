import { useContext } from "react";

//styles
import { purpleGradientButton } from "../../../../constants/styles";

//context
import { ConfigurationLinkScreenContext } from "../../../../context/ConfigurationLinkScreenContext/ConfigurationLinkScreenContext";

//components
import RGBAColorPicker from "../../../GenericComponents/RGBAColorPicker";
import PreviewedLinkConfiguration from "../../../LivePreview/LinkDataList/PreviewedLinkConfiguration";

//zustand
import { useLinksStore } from "../../../../store/useLinksStore";
import { useUserStore } from "../../../../store/useUserStore";

//api
import {
  api_createUserLink,
  api_updateUserLink,
} from "../../../../api/api_links";

const LinkConfigurationPreview = () => {
  const {
    linkConfiguration,
    handleUpdateLinkConfiguration,
    handleCloseAndClearConfigurationLinkScreen,
  } = useContext(ConfigurationLinkScreenContext);

  const { user } = useUserStore();
  const { handleAddLink, linkToEdit, handleUpdateAllLinkData } =
    useLinksStore();

  const handleUpdateOrCreateLink = async () => {
    if (linkToEdit && linkToEdit?.id !== 0) {
      const requestUpdateUserLink = await api_updateUserLink({
        link: linkConfiguration,
        userId: user.id,
      });

      if ("success" in requestUpdateUserLink) return;

      handleUpdateAllLinkData(requestUpdateUserLink);
      handleCloseAndClearConfigurationLinkScreen();
      return;
    }

    const requestCreateUserLink = await api_createUserLink({
      link: linkConfiguration,
      userId: user.id,
    });

    if ("success" in requestCreateUserLink) return;

    handleAddLink(requestCreateUserLink);
    handleCloseAndClearConfigurationLinkScreen();
  };

  return (
    <section className="flex flex-col items-center justify-center gap-10 w-full mt-15 ">
      <article className="flex flex-col items-center gap-4 w-full relative max-w-96">
        <RGBAColorPicker
          color={linkConfiguration.backgroundColor}
          onChange={(color) => {
            handleUpdateLinkConfiguration([
              {
                property: "backgroundColor",
                value: color,
              },
            ]);
          }}
        />
        <PreviewedLinkConfiguration link={linkConfiguration} />
      </article>
      <footer className="flex items-center gap-4 w-full">
        <button
          onClick={handleUpdateOrCreateLink}
          className={`${purpleGradientButton} font-semibold w-full h-10 cursor-pointer rounded-full`}
        >
          Finish
        </button>
      </footer>
    </section>
  );
};

export default LinkConfigurationPreview;
