import { useState } from "react";

//zustand
import { useUserStore } from "../../../store/useUserStore";
import { useScreensStateStore } from "../../../store/useScreensStateStore";

//components
import { motion } from "framer-motion";
import BackgroundColors from "./BackgroundColors";
import BackgroundImages from "./BackgroundImages";
import BackgroundEffects from "./BackgroundEffects";
import Modal from "../../GenericComponents/Modal";

//icons
import CloseIcon from "../../../assets/component-icons/CloseIcon";

//styles
import { purpleGradientButton } from "../../../constants/styles";

//api
import { api_updateUserBackgroundStyles } from "../../../api/api_users";

//utils
import { blobToBase64 } from "../../../utils/file";

//constants
import { NONE_KEY } from "../../../constants/common";
import Loader from "../../Loader/Loader";

const IMAGE_TAB_KEY = "Image";
const COLOR_TAB_KEY = "Color";
const EFFECTS_TAB_KEY = "Effects";
const backgroundTabs = [IMAGE_TAB_KEY, COLOR_TAB_KEY, EFFECTS_TAB_KEY];

export default function ConfigurationBackgroundScreen() {
  const { handleUpdateUser, user } = useUserStore();

  const { handleCloseScreen } = useScreensStateStore();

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

  const [textColor, setTextColor] = useState<string>(user.textColor);
  const [loading, setLoading] = useState(false);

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
    if (loading) return;

    setLoading(true);
    let requestBody = {
      backgroundColor,
      backgroundImage,
      backgroundEffect,
      textColor,
    };

    const requestUpdateUser = await api_updateUserBackgroundStyles({
      id: user?.id,
      ...requestBody,
    });

    if ("success" in requestUpdateUser) return setLoading(false);

    handleUpdateUser(requestUpdateUser);
    handleCloseScreen();
    setLoading(false);
  };

  return (
    <Modal>
      <article className="w-10/12 z-20 max-w-md flex flex-col gap-4 items-center bg-white shadow-2xl rounded-xl p-5 relative max-h-[85vh]">
        <CloseIcon
          onClick={handleCloseScreen}
          className="w-5 h-5 absolute top-3 right-3 cursor-pointer text-neutral-500"
        />
        <div
          className="w-full overflow-auto flex flex-col gap-4 items-center mt-5 px-2"
          style={{ height: "calc(80%-2em)" }}
        >
          <ul className="grid grid-cols-3 w-full  z-10 bg-white ">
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
          {currentTab === EFFECTS_TAB_KEY && (
            <BackgroundEffects
              backgroundEffect={backgroundEffect}
              handleSelectEffect={(effect) => setBackgroundEffect(effect)}
            />
          )}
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
              textColor={textColor}
              onChangeBackground={(color) => {
                setBackgroundColor(color);
              }}
              onChangeText={(color) => setTextColor(color)}
            />
          )}
        </div>

        <footer className="w-full">
          <button
            onClick={handleUpdateBackground}
            className={`${purpleGradientButton} py-2 p-4 flex items-center justify-center cursor-pointer w-full rounded-full font-semibold`}
          >
            {loading ? <Loader /> : "Save"}
          </button>
        </footer>
      </article>
    </Modal>
  );
}
