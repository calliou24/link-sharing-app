import { useState } from "react";
//components
import Modal from "../../GenericComponents/Modal";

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
import Loader from "../../Loader/Loader";

export default function ConfigurationLinkStyleScreen() {
  const { handleCloseScreen } = useScreensStateStore();

  const { user } = useUserStore();
  const { linkStyle: userLinkStyle, handleUpdateLinkStyle } =
    userLinkStyleStore();

  const [linkStyle, setLinkStyle] = useState(userLinkStyle);
  const [loading, setLoading] = useState(false);

  const {
    linkRoundness,
    linkShadow,
    linkTextAlign,
    linkIconAlign,
    linkBorder,
  } = linkStyle;

  const handleSaveLinkStyle = async () => {
    if (loading) return;

    setLoading(true);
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
    handleCloseScreen();
    setLoading(false);
  };

  return (
    <Modal>
      <article className="w-10/12 z-20 max-w-md flex flex-col items-center bg-white shadow-2xl rounded-xl p-5 relative max-h-[85vh]">
        <CloseIcon
          onClick={handleCloseScreen}
          className="w-5 h-5 absolute top-3 right-3 cursor-pointer text-neutral-500 "
        />
        <div
          className="w-full overflow-auto flex flex-col gap-4 mt-5"
          style={{ height: "calc(80%-2em)" }}
        >
          <p className="font-semibold mt-5 w-full">Roundness</p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 px-5 w-full ">
            {roundnessMenu.map((roundness, index) => {
              return (
                <li
                  className={`w-full hover:scale-105 transition-all cursor-pointer bg-neutral-100 h-10 ${roundness} ${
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
          <p className="font-semibold mt-5 w-full ">Border</p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 px-5 w-full">
            {borderMenu.map((border, index) => {
              return (
                <li
                  className={`w-full hover:scale-105 transition-all cursor-pointer bg-neutral-100 h-10  rounded ${border} ${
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
          <p className="font-semibold mt-5 w-full">Shadow</p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 px-5 w-full">
            {shadowMenu.map((shadow) => {
              return (
                <li
                  className={`w-full hover:scale-105 transition-all cursor-pointer bg-white shadow h-10 rounded ${shadow}  ${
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
          <p className="font-semibold mt-5 w-full">Text align</p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 font-semibold px-5 w-full">
            {textAlignMenu.map((align) => {
              return (
                <li
                  className={`w-full hover:scale-105 transition-all cursor-pointer bg-white shadow h-10 px-2 grid items-center gap-2 rounded ${align} ${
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
          <p className="font-semibold mt-5 w-full">Icon align</p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 font-semibold px-5 w-full">
            {iconAlignMenu.map((align) => {
              return (
                <li
                  className={`w-full hover:scale-105 transition-all cursor-pointer bg-white shadow h-10 px-2 grid items-center gap-2 rounded ${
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
                    <div
                      className={`w-6 h-6 bg-neutral-200 rounded ${align}`}
                    />
                  )}
                </li>
              );
            })}
          </ul>
        </div>
        <footer className="w-full mt-5" style={{ height: "20%" }}>
          <button
            className={`${purpleGradientButton} w-full flex items-center justify-center rounded-full h-10 cursor-pointer font-semibold`}
            onClick={handleSaveLinkStyle}
          >
            {loading ? <Loader /> : "Save"}
          </button>
        </footer>
      </article>
    </Modal>
  );
}
