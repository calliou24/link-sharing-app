//react
import { useContext } from "react";

//components
import { motion } from "framer-motion";

//constants
import { purpleGradientButton } from "../../constants/styles";

//icons
import ShareIcon from "../../assets/component-icons/ShareIcon";
import SettingsIcon from "../../assets/component-icons/SettingsIcon";

//context
import { LinkConfigurationContext } from "../../context/LinkConfigurationContext/LinkConfigurationContext";
import PlusIcon from "../../assets/component-icons/PlusIcon";
import LinkIcon from "../../assets/component-icons/LinkIcon";
import TextIcon from "../../assets/component-icons/TextIcon";

const VerticalDivider = () => {
  return (
    <div className="bg-neutral-300" style={{ height: "25px", width: "1px" }} />
  );
};

const floatingMenuShadow =
  "0px 0px .9310142993927002px 0px rgba(0, 0, 0, .17), 0px 0px 3.1270833015441895px 0px rgba(0, 0, 0, .08), 0px 7px 14px 0px rgba(0, 0, 0, .05)";

const iconClassName = "h-5 w-5 hover:text-purple-700 cursor-pointer";

const FloatingMenu = () => {
  const { handleShowConfigurationLinkScreen } = useContext(
    LinkConfigurationContext
  );

  return (
    <motion.div
      drag
      className=" text-zinc-700  p-4 fixed w-36 h-11 shadow-sm bg-white rounded flex items-center justify-center"
      //initial position at center bottom of screen
      style={{
        bottom: "10%",
        left: "calc(50% - 72px)",
        boxShadow: floatingMenuShadow,
      }}
      //   dragConstraints={containerRef}
      dragElastic={0.1}
      dragMomentum={false}
    >
      <ul className="flex items-center gap-4">
        <li className="flex items-center gap-2">
          <SettingsIcon className={iconClassName} />
          <VerticalDivider />
        </li>
        <li className="relative">
          <button
            onClick={() => handleShowConfigurationLinkScreen()}
            className={`relative ${purpleGradientButton} cursor-pointer w-8 h-8 text-white grid place-items-center relative z-10`}
          >
            <PlusIcon className="w-4 h-4" />
          </button>
        </li>
        <li className="flex items-center gap-2">
          <VerticalDivider />
          <ShareIcon className={iconClassName} />
        </li>
      </ul>
    </motion.div>
  );
};

export default FloatingMenu;
