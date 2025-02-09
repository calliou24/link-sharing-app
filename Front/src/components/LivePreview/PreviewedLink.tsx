import { useContext, useId } from "react";
//constants
// import {
//   socialMediaIcons,
//   socialMediaColors,
// } from "../../constants/social-media";
import { LinkType } from "../../types/link";
import { LinkConfigurationContext } from "../../context/LinkConfigurationContext";
import RenderIconByType from "../ConfigurationLinkScreen/RenderIconByType";

const PreviewedLink = ({ link }: { link: LinkType }) => {
  const keyGenerated = useId();

  const { handleModifyLinkProperty } = useContext(LinkConfigurationContext);

  return (
    <div
      key={keyGenerated}
      // style={{ background: socialMediaColors?.[link?.type] }}
      className=" cursor-default rounded-md h-11 w-[90%] font-semibold absolute top-0 left-[10%] flex items-center gap-2 px-3 border border-neutral-200"
    >
      {/* <img className="h-6 w-6" src={socialMediaIcons?.[link?.type]} /> */}
      <RenderIconByType
        type={link?.type}
        JSXElementProps={{
          className: "w-6 h-6",
        }}
      />
      <input
        type="text"
        className="w-full h-full outline-0  "
        value={link?.title}
        onChange={(e) =>
          handleModifyLinkProperty("title", e.target.value, link?.id)
        }
      />
    </div>
  );
};

export default PreviewedLink;
