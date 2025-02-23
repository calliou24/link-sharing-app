//react
import { useContext } from "react";

//components
import { motion } from "framer-motion";

//constants
import { purpleGradientButton } from "../../constants/styles";

//icons
import PlusIcon from "../../assets/component-icons/PlusIcon";
import ShareIcon from "../../assets/component-icons/ShareIcon";
import SettingsIcon from "../../assets/component-icons/SettingsIcon";
import ProfileCircle from "../../assets/component-icons/ProfileCircle";
import LinkIcon from "../../assets/component-icons/LinkIcon";

//context
import { ScreenStateContext } from "../../context/ScreensStateContext/ScreenStateContext";
import ImageIcon from "../../assets/component-icons/ImageIcon";

const VerticalDivider = () => {
  return (
    <div className="bg-neutral-300" style={{ height: "25px", width: "1px" }} />
  );
};

const floatingMenuShadow =
  "0px 0px .9310142993927002px 0px rgba(0, 0, 0, .17), 0px 0px 3.1270833015441895px 0px rgba(0, 0, 0, .08), 0px 7px 14px 0px rgba(0, 0, 0, .05)";

const iconClassName = "h-5 w-5 hover:text-purple-700 cursor-pointer";

const FloatingMenu = () => {
  const {
    handleShowConfigurationLinkScreen,
    handleShowConfigurationUserScreen,
  } = useContext(ScreenStateContext);

  return (
    <motion.div
      drag
      initial={{
        cursor: "grab",
      }}
      whileTap={{ cursor: "grabbing" }}
      className=" text-zinc-700  p-4 fixed h-11 shadow-sm bg-white rounded flex items-center justify-center z-300"
      //initial position at center bottom of screen
      style={{
        bottom: "10%",
        left: "calc(50% - 115px)",
        width: 230,
        boxShadow: floatingMenuShadow,
      }}
      //   dragConstraints={containerRef}
      dragMomentum={false}
    >
      <ul className="flex items-center gap-4">
        <li className="relative flex items-center gap-2">
          <button
            onClick={() => handleShowConfigurationLinkScreen()}
            className={`relative ${purpleGradientButton} cursor-pointer w-8 h-8 text-white grid place-items-center relative z-10`}
          >
            <PlusIcon className="w-4 h-4" />
          </button>

          <VerticalDivider />
        </li>
        <li className="flex items-center gap-2">
          <ProfileCircle
            className={iconClassName}
            onClick={handleShowConfigurationUserScreen}
          />
        </li>
        <li className="flex items-center gap-2">
          <ImageIcon
            className={iconClassName}
            // onClick={handleShowConfigurationUserScreen}
          />
        </li>
        <li>
          <button className="flex items-center gap-1 hover:underline text-purple-500 cursor-pointer">
            <ShareIcon className={iconClassName} />
            Preview
          </button>
        </li>
      </ul>
    </motion.div>
  );
};

export default FloatingMenu;
