//zustand
import { useScreensStateStore } from "../../../store/useScreensStateStore";

//components
import GoBackButton from "../ConfigurationLinkScreen/Steps/GoBackButton";

//images
import bgImage1 from "../../../assets/background-images/bg-image-1.png";
import bgImage2 from "../../../assets/background-images/bg-image-2.png";
import bgImage3 from "../../../assets/background-images/bg-image-3.png";
import bgImage4 from "../../../assets/background-images/bg-image-4.png";
import bgImage5 from "../../../assets/background-images/bg-image-5.png";
import UploadFileIcon from "../../../assets/component-icons/UploadFileIcon";

//styles
import { purpleGradientButton } from "../../../constants/styles";
import SectionTitle from "../../SectionTitle/SectionTitle";
import RGBAColorPicker from "../../GenericComponents/RGBAColorPicker";
import { useState } from "react";
import { api_updateUser } from "../../../api/api_users";
import { useUserStore } from "../../../store/useUserStore";

const backgroundImages = [bgImage1, bgImage2, bgImage3, bgImage4, bgImage5];
const backgroundEffects = [
  {
    label: "None",
    name: "none",
  },
  {
    label: "Blur",
    name: "blur",
  },
];

export default function ConfigurationBackgroundScreen() {
  const { handleCloseScreen } = useScreensStateStore();
  const { handleUpdateUser, user } = useUserStore();

  const [backgroundImage, setBackgroundImage] = useState<string>("");
  const [backgroundColor, setBackgroundColor] = useState<string>("");
  const [backgroundEffect, setBackgroundEffect] = useState<string>("");

  const handleUpdateBackground = async () => {
    const requestUpdateUser = await api_updateUser({
      id: user?.id,
      backgroundColor,
      backgroundEffect,
      backgroundImage,
    });

    if ("success" in requestUpdateUser) return;

    handleUpdateUser(requestUpdateUser);
  };

  return (
    <section className="fixed top-0 left-0 w-full h-full z-500 bg-white grid place-items-center overflow-y-auto">
      <GoBackButton handleGoBack={handleCloseScreen} />
      <article className="flex flex-col items-center justify-center gap-10 w-10/12 max-w-2xl mt-10 pb-10">
        <h1 className="font-bold text-3xl">Customize Background</h1>
        <ul className="grid grid-cols-2 gap-5 w-full">
          {backgroundEffects.map((effect, index) => {
            return (
              <li
                key={"effect_" + effect + "_" + index}
                className="flex justify-between border border-neutral-300 p-4 rounded cursor-pointer"
                onClick={() => {
                  setBackgroundEffect(effect.name);
                }}
              >
                <p className="text-[#0e141b] text-sm font-medium leading-normal">
                  {effect.label}
                </p>
                <input
                  type="radio"
                  className="cursor-pointer h-5 w-5 border-2 border-[#d0dbe7] bg-transparent text-transparent checked:border-[#1980e6] focus:outline-none focus:ring-0 focus:ring-offset-0 checked:focus:border-[#1980e6]"
                  name={effect.name}
                  checked={backgroundEffect === effect.name}
                />
              </li>
            );
          })}
        </ul>
        <ul
          className="w-full grid gap-5"
          style={{
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          }}
        >
          <li
            className={`${purpleGradientButton} aspect-3/2 w-full shadow cursor-pointer  flex flex-col items-center justify-center gap-2`}
          >
            <UploadFileIcon className="w-10 h-10" />
            <p className="font-semibold">Upload an Image</p>
          </li>
          {backgroundImages.map((image, index) => {
            return (
              <li
                key={index}
                className="aspect-3/2 w-full shadow cursor-pointer"
              >
                <img src={image} className="rounded cover w-full h-full" />
              </li>
            );
          })}
        </ul>
        <SectionTitle sectionTitle="or" />
        <div className="grid grid-cols-2 w-full gap-5">
          <RGBAColorPicker
            color={backgroundColor}
            onChange={(color) => setBackgroundColor(color)}
          />
          <div
            className="rounded h-full w-full border border-neutral-300"
            style={{ background: backgroundColor }}
          />
        </div>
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
