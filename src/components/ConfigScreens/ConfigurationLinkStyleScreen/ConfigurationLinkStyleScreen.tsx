import { useState } from "react";
//components
import Modal from "../../GenericComponents/Modal";
import SectionTitle from "../../SectionTitle/SectionTitle";

//icons
import CloseIcon from "../../../assets/component-icons/CloseIcon";

//zustand
import { useUserStore } from "../../../store/useUserStore";
import { useScreensStateStore } from "../../../store/useScreensStateStore";
import { userLinkStyleStore } from "../../../store/useLinkStyleStore,";

//styles
import {
  bgGradientPurple,
  purpleGradientButton,
} from "../../../constants/styles";

//constant
import { NONE_KEY } from "../../../constants/common";
import {
  borderMenu,
  iconAlignMenu,
  roundnessMenu,
  shadowMenu,
  textAlignMenu,
} from "../../../constants/linkStyles";

//api
import { api_UpdateUserLinkStyle } from "../../../api/api_link_style";

export default function ConfigurationLinkStyleScreen() {
  const { handleCloseScreen } = useScreensStateStore();

  const { user } = useUserStore();
  const { linkStyle: userLinkStyle, handleUpdateLinkStyle } =
    userLinkStyleStore();

  const [linkStyle, setLinkStyle] = useState(userLinkStyle);

  const {
    linkRoundness,
    linkShadow,
    linkTextAlign,
    linkIconAlign,
    linkBorder,
  } = linkStyle;

  const handleSaveLinkStyle = async () => {
    const updatedLinkStyles = await api_UpdateUserLinkStyle({
      userId: user.id,
      linkStyleBody: {
        linkRoundness,
        linkBorder,
        linkShadow,
        linkTextAlign,
        linkIconAlign,
      },
    });

    handleUpdateLinkStyle(updatedLinkStyles);
  };

  return (
    <Modal>
      <article className="w-10/12 z-20 max-w-md flex flex-col gap-4 items-center bg-white shadow-2xl rounded-xl p-5 relative">
        <CloseIcon
          onClick={handleCloseScreen}
          className="w-5 h-5 absolute top-3 right-3 cursor-pointer text-neutral-500"
        />

        <div className="mt-5" />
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

        <SectionTitle sectionTitle="Border" className="text-sm" />
        <ul className="grid grid-cols-3 gap-4">
          {borderMenu.map((border, index) => {
            return (
              <li
                className={`hover:scale-105 transition-all cursor-pointer bg-neutral-100 h-10 w-30  rounded ${border} ${
                  border === linkBorder ? bgGradientPurple : ""
                } `}
                key={index}
                onClick={() =>
                  setLinkStyle({
                    ...linkStyle,
                    linkBorder: border,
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
                className={`hover:scale-105 transition-all cursor-pointer bg-white shadow h-10 w-30 rounded ${shadow}  ${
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
                className={`hover:scale-105 transition-all cursor-pointer bg-white shadow h-10 w-30 px-2 grid items-center gap-2 rounded ${align} ${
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
                className={`hover:scale-105 transition-all cursor-pointer bg-white shadow h-10 w-30 px-2 grid items-center gap-2 rounded ${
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
                {align !== NONE_KEY && (
                  <div className={`w-6 h-6 bg-neutral-200 rounded ${align}`} />
                )}
              </li>
            );
          })}
        </ul>
        <footer className="w-full mt-5">
          <button
            className={`${purpleGradientButton} w-full rounded-full h-10 cursor-pointer`}
            onClick={handleSaveLinkStyle}
          >
            Save
          </button>
        </footer>
      </article>
    </Modal>
  );
}
