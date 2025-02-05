import { useContext } from "react";
import {
  socialMediaColors,
  socialMediaIcons,
} from "../../../../constants/social-media";
import { LinkType } from "../../../../types/link";
import { LinkConfigurationContext } from "../../../../context/LinkConfigurationContext";

type SocialMediaMenuPropsTypes = {
  open: boolean;
  linkId: number;
};

const socialMediaTypesList = Object.keys(socialMediaIcons);

const SocialMediaMenu = ({ open, linkId }: SocialMediaMenuPropsTypes) => {
  const { handleModifyLinkProperty } = useContext(LinkConfigurationContext);

  if (!open) return null;

  return (
    <ul
      style={{
        boxShadow:
          "rgba(60, 64, 67, 0.3) 0px 1px 2px 0px, rgba(60, 64, 67, 0.15) 0px 2px 6px 2px",
      }}
      className=" 
                    bottom-0 
                    left-10 
                    z-100 absolute 
                    grid 
                    grid-cols-4 gap-3 
                    w-56 h-42 
                    overflow-y-auto 
                    bg-white 
                    py-3 px-4 
                    rounded-lg  
                    border-1 
                    border-gray-300
                "
    >
      {socialMediaTypesList.map((type, index: number) => (
        <li
          key={index}
          className="
                            h-10
                            w-full
                            flex 
                            flex-col items-center justify-center 
                            gap-4 
                            rounded-md 
                            p-2 
                            cursor-pointer 
                            transition-all
                            duration-100
                            hover:rotate-12
                        "
          style={{
            background: socialMediaColors?.[type as LinkType],
          }}
          onClick={() => handleModifyLinkProperty("type", type, linkId)}
        >
          <img
            className=" h-12 w-12"
            src={socialMediaIcons?.[type]}
            alt="social media"
          />
          {/* <p className="text-white text-2xl font-semibold lowercase">{type}</p> */}
        </li>
      ))}
    </ul>
  );
};

export default SocialMediaMenu;
