import { useCallback, useState } from "react";

//constants
import {
  socialMediaColors,
  socialMediaIcons,
} from "../../../../constants/social-media";

//types
import { Link } from "../../../../types/link";

//components
import SocialMediaMenu from "./SocialMediaMenu";

type LinkTypeSelectorProps = {
  link: Link;
};

const LinkTypeSelector = ({ link }: LinkTypeSelectorProps) => {
  const [openSocialMediaMenu, setOpenSocialMediaMenu] =
    useState<boolean>(false);

  const handleOpenAndCloseSocialMediaMenu = useCallback(() => {
    setOpenSocialMediaMenu(!openSocialMediaMenu);
  }, [openSocialMediaMenu]);

  return (
    <button
      className="rounded-md p-2 cursor-pointer relative h-10 w-10"
      style={{
        background: socialMediaColors?.[link.type],
      }}
    >
      <div
        onClick={handleOpenAndCloseSocialMediaMenu}
        className="absolute top-0 left-0 h-10 w-10"
      />
      <img
        className="h-11/12 w-11/12"
        src={socialMediaIcons?.[link.type]}
        alt=""
      />

      <SocialMediaMenu linkId={link.id} open={openSocialMediaMenu} />
    </button>
  );
};

export default LinkTypeSelector;
