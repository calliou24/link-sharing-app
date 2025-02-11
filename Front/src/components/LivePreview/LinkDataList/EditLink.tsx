import { useCallback, useContext } from "react";

//icons
import PencilIcon from "../../../assets/component-icons/PencilIcon";

//context
import { ScreenStateContext } from "../../../context/ScreensStateContext/ScreenStateContext";
import { LinkConfigurationContext } from "../../../context/LinkConfigurationContext/LinkConfigurationContext";

//types
import { LinkType } from "../../../types/link";

type EditLinkPropsType = {
  link: LinkType;
};

const EditLink = ({ link }: EditLinkPropsType) => {
  const { handleSetEditLink } = useContext(LinkConfigurationContext);
  const { handleShowConfigurationLinkScreen } = useContext(ScreenStateContext);

  const handleEditLink = useCallback(
    (link: LinkType) => {
      handleSetEditLink(link);
      handleShowConfigurationLinkScreen();
    },
    [link]
  );

  return (
    <div
      className="absolute flex items-center justify-center right-[-1.5rem] text-purple-700"
      onClick={() => handleEditLink(link)}
    >
      <PencilIcon className="w-5 h-5 cursor-pointer " />
    </div>
  );
};

export default EditLink;
