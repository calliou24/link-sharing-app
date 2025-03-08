//icons
import PencilIcon from "../../../assets/component-icons/PencilIcon";

//context

//types
import { LinkType } from "../../../types/link";

//zustand
import { useLinksStore } from "../../../store/useLinksStore";
import { useScreensStateStore } from "../../../store/useScreensStateStore";
import { ScreenStateEnum } from "../../../types/screens";

type EditLinkPropsType = {
  link: LinkType;
};

const EditLink = ({ link }: EditLinkPropsType) => {
  const { handleSetEditLink } = useLinksStore();

  const { handleShowScreen } = useScreensStateStore();

  const handleEditLink = (link: LinkType) => {
    handleSetEditLink(link);
    handleShowScreen(ScreenStateEnum.LINK_SCREEN_KEY);
  };

  return (
    <div
      className="flex items-center justify-center"
      onClick={() => handleEditLink(link)}
    >
      <PencilIcon className="w-5 h-5 cursor-pointer text-purple-700 " />
    </div>
  );
};

export default EditLink;
