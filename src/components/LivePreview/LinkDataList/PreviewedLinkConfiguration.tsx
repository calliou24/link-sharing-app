//motion
import { motion } from "framer-motion";

//constants
import { NONE_KEY } from "../../../constants/common";

//types
import { LinkEnum, LinkType } from "../../../types/link";

//zustand
import { useLinksStore } from "../../../store/useLinksStore";
import { userLinkStyleStore } from "../../../store/useLinkStyleStore,";

//components
import RenderIconByType from "../../RenderIconByType/RenderIconByType";
// import { isValidExternalHttpsLink } from "../../../utils/validations";

//utils

const PreviewedLinkConfiguration = ({ link }: { link: LinkType }) => {
  const { linkStyle } = userLinkStyleStore();
  const { publishedLinks } = useLinksStore();

  const linkTextAlign = linkStyle.linkTextAlign ? linkStyle.linkTextAlign : "";
  const linkIconAlign = linkStyle.linkIconAlign ? linkStyle.linkIconAlign : "";

  const iconTextSeparations =
    link.type === LinkEnum.NONE || linkTextAlign.includes("center")
      ? {}
      : {
          marginRight: linkIconAlign.includes("end") ? "3.5em" : "0px",
          marginLeft: linkIconAlign.includes("start") ? "3.5em" : "0px",
        };

  const isValidUrl = link.url;
  // && isValidExternalHttpsLink(link.url);

  return (
    <motion.div
      className={`h-13 w-full font-semibold grid items-center gap-2 px-3 z-10 ${linkStyle.linkRoundness} ${linkStyle.linkShadow} ${linkStyle.linkTextAlign} ${linkStyle.linkBorder}`}
      style={{
        background: link.backgroundColor,
        borderColor: link.borderColor,
      }}
    >
      {publishedLinks && isValidUrl && (
        <a
          className="absolute w-full h-full opacity-0 top-0 left-0"
          href={link.url}
          target="_blank"
          rel="noreferrer noopener"
        />
      )}
      {linkStyle.linkIconAlign !== NONE_KEY && (
        <RenderIconByType
          customIcon={link.customIcon}
          type={link.type}
          className={" ml-2 mr-2 w-10 h-10 absolute " + linkStyle.linkIconAlign}
        />
      )}
      <p
        className=" whitespace-nowrap"
        style={{
          color: link.textColor,
          width: "calc(100% - 2em)",
          ...iconTextSeparations,
        }}
      >
        {link.title}
      </p>
    </motion.div>
  );
};

export default PreviewedLinkConfiguration;
