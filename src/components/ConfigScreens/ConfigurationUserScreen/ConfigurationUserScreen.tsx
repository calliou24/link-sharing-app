//portal

//components
// import GoBackButton from "../ConfigurationLinkScreen/Steps/GoBackButton";

import ProfilePictureEditor from "./ProfileEditor/ProfilePictureEditor";
import ProfileDetailsEditor from "./ProfileEditor/ProfileDetailsEditor";
import Modal from "../../GenericComponents/Modal";
import CloseIcon from "../../../assets/component-icons/CloseIcon";

//zustand
import { useScreensStateStore } from "../../../store/useScreensStateStore";

const ConfigurationUserScreen = () => {
  const { handleCloseScreen } = useScreensStateStore();
  return (
    <Modal>
      <article className="w-10/12 z-20 max-w-md flex flex-col gap-4 items-center bg-white shadow-2xl rounded-xl p-5 relative">
        <CloseIcon
          onClick={handleCloseScreen}
          className="w-5 h-5 absolute top-3 right-3 cursor-pointer text-neutral-500"
        />
        <ProfilePictureEditor />
        <ProfileDetailsEditor />
      </article>
    </Modal>
  );
};
export default ConfigurationUserScreen;
