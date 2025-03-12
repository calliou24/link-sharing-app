import { useContext, useState } from "react";

//styles
import { purpleGradientButton } from "../../../../constants/styles";

//context
import { ConfigurationLinkScreenContext } from "../../../../context/ConfigurationLinkScreenContext/ConfigurationLinkScreenContext";

//components
import PreviewedLinkConfiguration from "../../../LivePreview/LinkDataList/PreviewedLinkConfiguration";

//zustand
import { useLinksStore } from "../../../../store/useLinksStore";
import { useUserStore } from "../../../../store/useUserStore";

//api
import {
  api_createUserLink,
  api_updateUserLink,
} from "../../../../api/api_links";

import ColorInput from "../../../GenericComponents/ColorInput";
import { LinkType } from "../../../../types/link";
import Loader from "../../../Loader/Loader";

type ColorInputsType = {
  label: string;
  name: keyof LinkType;
};

const colorInputs: ColorInputsType[] = [
  {
    label: "Background Color",
    name: "backgroundColor",
  },
  {
    label: "Text Color",
    name: "textColor",
  },
  {
    label: "Border Color",
    name: "borderColor",
  },
];

const LinkConfigurationPreview = () => {
  const {
    linkConfiguration,
    handleUpdateLinkConfiguration,
    handleCloseAndClearConfigurationLinkScreen,
  } = useContext(ConfigurationLinkScreenContext);

  const { user } = useUserStore();
  const { handleAddLink, linkToEdit, handleUpdateAllLinkData } =
    useLinksStore();

  const [openedPicker, setOpenedPicker] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpdateOrCreateLink = async () => {
    if (loading) return;

    setLoading(true);
    if (linkToEdit && linkToEdit?.id !== 0) {
      const requestUpdateUserLink = await api_updateUserLink({
        link: linkConfiguration,
        userId: user.id,
      });

      if ("success" in requestUpdateUserLink) return setLoading(false);

      handleUpdateAllLinkData(requestUpdateUserLink);
      handleCloseAndClearConfigurationLinkScreen();
      setLoading(false);
      return;
    }

    const requestCreateUserLink = await api_createUserLink({
      link: linkConfiguration,
      userId: user.id,
    });

    if ("success" in requestCreateUserLink) return setLoading(false);

    handleAddLink(requestCreateUserLink);
    handleCloseAndClearConfigurationLinkScreen();
    setLoading(false);
  };

  return (
    <section className="flex flex-col items-center justify-center gap-10 w-full mt-15 ">
      <article className="flex flex-col items-center gap-4 w-full relative max-w-96">
        <ul className="w-full grid gap-3">
          {colorInputs.map((input) => {
            return (
              <li className="w-full">
                <ColorInput
                  label={input.label}
                  openPicker={input.name === openedPicker}
                  handleOpenPicker={() => setOpenedPicker(input.name)}
                  handleClosePicker={() => setOpenedPicker("")}
                  onChange={(color) =>
                    handleUpdateLinkConfiguration([
                      { property: input.name, value: color },
                    ])
                  }
                  value={linkConfiguration[input.name] as string}
                />
              </li>
            );
          })}
        </ul>
        <PreviewedLinkConfiguration link={linkConfiguration} />
      </article>
      <footer className="flex items-center gap-4 w-full">
        <button
          onClick={handleUpdateOrCreateLink}
          className={`${purpleGradientButton} font-semibold flex items-center justify-center w-full h-10 cursor-pointer rounded-full`}
        >
          {loading ? <Loader /> : "Finish"}
        </button>
      </footer>
    </section>
  );
};

export default LinkConfigurationPreview;
