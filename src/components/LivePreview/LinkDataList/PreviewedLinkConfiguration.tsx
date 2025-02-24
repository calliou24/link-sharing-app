//motion
import { motion } from "framer-motion";

//constants

//types
import { LinkType } from "../../../types/link";

//context

//components
import RenderIconByType from "../../RenderIconByType/RenderIconByType";
import { getContrastColor } from "../../../utils/colours";

const PreviewedLinkConfiguration = ({ link }: { link: LinkType }) => {
  return (
    <motion.div
      className="rounded-md h-11 w-full font-semibold flex items-center gap-2 px-3 z-10 shadow border border-neutral-100"
      style={{ background: link?.backgroundColor }}
    >
      <RenderIconByType
        customIcon={link?.customIcon}
        type={link?.type}
        JSXElementProps={{
          className: "w-6 h-6",
        }}
      />
      <p
        style={{
          color: getContrastColor(link?.backgroundColor),
        }}
      >
        {link?.title}
      </p>
    </motion.div>
  );
};

export default PreviewedLinkConfiguration;
