//motion
import { motion } from "framer-motion";

//constants
import { NONE_KEY } from "../../../constants/common";

//types
import { LinkEnum, LinkType } from "../../../types/link";

//zustand
import { userLinkStyleStore } from "../../../store/useLinkStyleStore,";

//components
import RenderIconByType from "../../RenderIconByType/RenderIconByType";

//utils
import { getContrastColor } from "../../../utils/colours";

const PreviewedLinkConfiguration = ({ link }: { link: LinkType }) => {
  const { linkStyle } = userLinkStyleStore();

  const iconTextSeparations =
    link.type === LinkEnum.NONE || linkStyle.linkTextAlign.includes("center")
      ? {}
      : {
          marginRight: linkStyle.linkIconAlign.includes("end") ? "2em" : "0px",
          marginLeft: linkStyle.linkIconAlign.includes("start") ? "2em" : "0px",
        };

  return (
    <motion.div
      className={` h-11 w-full max-w-96 font-semibold grid items-center gap-2 px-3 z-10 ${linkStyle.linkRoundness} ${linkStyle.linkShadow} ${linkStyle.linkTextAlign}`}
      style={{ background: link?.backgroundColor }}
    >
      {linkStyle.linkIconAlign !== NONE_KEY && (
        <RenderIconByType
          customIcon={link?.customIcon}
          type={link?.type}
          JSXElementProps={{
            className: "w-6 h-6 absolute " + linkStyle.linkIconAlign,
          }}
        />
      )}
      <p
        className=" whitespace-nowrap"
        style={{
          color: getContrastColor(link?.backgroundColor),
          width: "calc(100% - 2em)",
          ...iconTextSeparations,
        }}
      >
        {link?.title}
      </p>
    </motion.div>
  );
};

export default PreviewedLinkConfiguration;
