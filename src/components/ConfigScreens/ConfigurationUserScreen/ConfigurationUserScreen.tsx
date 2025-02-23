//portal
import { createPortal } from "react-dom";

//components
import GoBackButton from "../ConfigurationLinkScreen/Steps/GoBackButton";

import ProfilePictureEditor from "./ProfileEditor/ProfilePictureEditor";
import ProfileDetailsEditor from "./ProfileEditor/ProfileDetailsEditor";
import { useScreensStateStore } from "../../../store/useScreensStateStore";

//context

const ConfigurationUserScreen = () => {
  const { handleCloseScreen } = useScreensStateStore();

  return createPortal(
    <section className="fixed w-screen h-screen bg-white top-0 left-0 z-500 flex items-center justify-center">
      <GoBackButton handleGoBack={handleCloseScreen} />
      <article className="w-10/12 max-w-md flex flex-col gap-4 items-center">
        <ProfilePictureEditor />
        <ProfileDetailsEditor />
      </article>
    </section>,
    document.body
  );
};
export default ConfigurationUserScreen;
