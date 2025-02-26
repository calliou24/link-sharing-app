import { useState } from "react";

//zustand
import { useUserStore } from "../../../store/useUserStore";
import { useScreensStateStore } from "../../../store/useScreensStateStore";

//components
import { motion } from "framer-motion";
import GoBackButton from "../ConfigurationLinkScreen/Steps/GoBackButton";
import BackgroundColors from "./BackgroundColors";
import BackgroundImages from "./BackgroundImages";
import BackgroundEffects from "./BackgroundEffects";

//images

//styles
import { purpleGradientButton } from "../../../constants/styles";

//api
import { api_updateUser } from "../../../api/api_users";

//utils
import { blobToBase64 } from "../../../utils/file";

//constants
import { NONE_KEY } from "../../../constants/images";

const IMAGE_TAB_KEY = "Image";
const COLOR_TAB_KEY = "Color";
const backgroundTabs = [IMAGE_TAB_KEY, COLOR_TAB_KEY];

export default function ConfigurationBackgroundScreen() {
  const { handleCloseScreen } = useScreensStateStore();
  const { handleUpdateUser, user } = useUserStore();

  const [currentTab, setCurrentTab] = useState<string>(
    user.backgroundColor != NONE_KEY ? COLOR_TAB_KEY : IMAGE_TAB_KEY
  );

  const [backgroundImage, setBackgroundImage] = useState<string>(
    user.backgroundImage
  );
  const [backgroundColor, setBackgroundColor] = useState<string>(
    user.backgroundColor
  );
  const [backgroundEffect, setBackgroundEffect] = useState<string>(
    user.backgroundEffect
  );

  const handleUploadBackgroundFile = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!(file instanceof Blob)) return;

    const b64File = await blobToBase64(file);

    if (!b64File) return;

    setBackgroundImage(b64File);
  };

  const handleUpdateBackground = async () => {
    let requestBody: {
      backgroundImage?: string;
      backgroundColor?: string;
      backgroundEffect?: string;
    } = {};

    if (currentTab === COLOR_TAB_KEY && backgroundColor) {
      requestBody.backgroundColor = backgroundColor;
      requestBody.backgroundImage = NONE_KEY;
    }

    if (currentTab === IMAGE_TAB_KEY && backgroundEffect) {
      requestBody.backgroundImage = backgroundImage;
      requestBody.backgroundColor = NONE_KEY;
    }

    if (backgroundEffect) requestBody.backgroundEffect = backgroundEffect;

    const requestUpdateUser = await api_updateUser({
      id: user?.id,
      ...requestBody,
    });

    if ("success" in requestUpdateUser) return;

    handleUpdateUser(requestUpdateUser);
    handleCloseScreen();
  };

  return (
    <section className="fixed top-0 left-0 w-full h-full z-500 bg-white grid place-items-center overflow-y-auto">
      <GoBackButton handleGoBack={handleCloseScreen} />
      <article className="flex flex-col items-center justify-center gap-10 w-10/12 max-w-2xl mt-10 pb-10">
        <h1 className="font-bold text-3xl">Customize Background</h1>
        <BackgroundEffects
          backgroundEffect={backgroundEffect}
          handleSelectEffect={(effect) => setBackgroundEffect(effect)}
        />
        <ul className="grid grid-cols-2 w-full">
          {backgroundTabs.map((tab) => {
            return (
              <motion.li
                key={tab}
                className={`rounded-tl rounded-tr transition-all hover:bg-neutral-50 border-b-2 border-neutral-200 ${
                  currentTab === tab ? "border-purple-500" : ""
                } cursor-pointer text-center py-2 font-semibold `}
                onClick={() => setCurrentTab(tab)}
              >
                {tab}
              </motion.li>
            );
          })}
        </ul>
        {currentTab === IMAGE_TAB_KEY && (
          <BackgroundImages
            handleUploadBackgroundFile={handleUploadBackgroundFile}
            backgroundImage={backgroundImage}
            handleSelectImagePreset={(tag) => setBackgroundImage(tag)}
          />
        )}
        {currentTab === COLOR_TAB_KEY && (
          <BackgroundColors
            backgroundColor={backgroundColor}
            onChange={(color) => {
              setBackgroundColor(color);
            }}
          />
        )}
        <footer>
          <button
            onClick={handleUpdateBackground}
            className={`${purpleGradientButton} py-2 p-4 cursor-pointer`}
          >
            Save
          </button>
        </footer>
      </article>
    </section>
  );
}
