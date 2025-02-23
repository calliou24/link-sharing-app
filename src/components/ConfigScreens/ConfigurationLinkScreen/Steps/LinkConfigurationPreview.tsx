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
    <section className="flex flex-col items-center justify-center gap-10 h-screen w-screen ">
      <article className="flex flex-col gap-4 w-10/12 max-w-96 relative">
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
