import { useState } from "react";
//components
import Modal from "../../GenericComponents/Modal";
import SectionTitle from "../../SectionTitle/SectionTitle";

//icons
import CloseIcon from "../../../assets/component-icons/CloseIcon";

//zustand
import { useScreensStateStore } from "../../../store/useScreensStateStore";

//styles
import {
  bgGradientPurple,
  purpleGradientButton,
} from "../../../constants/styles";

//constant
import {
  iconAlignMenu,
  roundnessMenu,
  shadowMenu,
  textAlignMenu,
} from "../../../constants/linkStyles";

export default function ConfigurationLinkStyleScreen() {
  const { handleCloseScreen } = useScreensStateStore();

  const [linkStyle, setLinkStyle] = useState({
    linkRoundness: "",
    linkShadow: "",
    linkTextAlign: "",
    linkIconAlign: "",
  });

  const { linkRoundness, linkShadow, linkTextAlign, linkIconAlign } = linkStyle;

  return (
    <Modal>
      <article className="w-10/12 z-20 max-w-md flex flex-col gap-4 items-center bg-white shadow-2xl rounded-xl p-5 relative">
        <CloseIcon
          onClick={handleCloseScreen}
          className="w-5 h-5 absolute top-3 right-3 cursor-pointer text-neutral-500"
        />

        <SectionTitle sectionTitle="Roundness" className="text-sm" />
        <ul className="grid grid-cols-3 gap-4">
          {roundnessMenu.map((roundness, index) => {
            return (
              <li
                className={`hover:scale-105 transition-all cursor-pointer bg-neutral-100 h-10 w-30 ${roundness} ${
                  roundness === linkRoundness ? bgGradientPurple : ""
                } `}
                key={index}
                onClick={() =>
                  setLinkStyle({
                    ...linkStyle,
                    linkRoundness: roundness,
                  })
                }
              />
            );
          })}
        </ul>

        <SectionTitle sectionTitle="Shadow" className="text-sm" />

        <ul className="grid grid-cols-3 gap-4">
          {shadowMenu.map((shadow) => {
            return (
              <li
                className={`hover:scale-105 transition-all border border-neutral-200 cursor-pointer bg-white shadow h-10 w-30 ${shadow}  ${
                  shadow === linkShadow ? bgGradientPurple : ""
                }`}
                onClick={() =>
                  setLinkStyle({
                    ...linkStyle,
                    linkShadow: shadow,
                  })
                }
              />
            );
          })}
        </ul>

        <SectionTitle sectionTitle="Text align" className="text-sm" />

        <ul className="grid grid-cols-3 gap-4 font-semibold">
          {textAlignMenu.map((align) => {
            return (
              <li
                className={`hover:scale-105 transition-all border border-neutral-200 cursor-pointer bg-white shadow h-10 w-30 px-2 grid items-center gap-2 ${align} ${
                  align === linkTextAlign
                    ? bgGradientPurple + " text-white "
                    : ""
                }`}
                onClick={() =>
                  setLinkStyle({
                    ...linkStyle,
                    linkTextAlign: align,
                  })
                }
              >
                Align
              </li>
            );
          })}
        </ul>

        <SectionTitle sectionTitle="Icon align" className="text-sm" />
        <ul className="grid grid-cols-3 gap-4 font-semibold">
          {iconAlignMenu.map((align) => {
            return (
              <li
                className={`hover:scale-105 transition-all border border-neutral-200 cursor-pointer bg-white shadow h-10 w-30 px-2 flex items-center gap-2 ${align} ${
                  align === linkIconAlign
                    ? bgGradientPurple + " text-white "
                    : ""
                }`}
                onClick={() =>
                  setLinkStyle({
                    ...linkStyle,
                    linkIconAlign: align,
                  })
                }
              >
                <div className="w-6 h-6 bg-neutral-200 rounded" />
              </li>
            );
          })}
        </ul>
        <footer className="w-full mt-5">
          <button
            className={`${purpleGradientButton} w-full rounded-full h-10 cursor-pointer`}
          >
            Save
          </button>
        </footer>
      </article>
    </Modal>
  );
}
