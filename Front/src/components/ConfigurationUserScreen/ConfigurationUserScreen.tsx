import { createPortal } from "react-dom";

//components
import GoBackButton from "../ConfigurationLinkScreen/Steps/GoBackButton";

import ProfilePictureEditor from "./ProfilePicture/ProfilePictureEditor";
import ProfileDetailsEditor from "./ProfilePicture/ProfileDetailsEditor";

const ConfigurationUserScreen = () => {
  return createPortal(
    <section className="fixed w-screen h-screen bg-white top-0 left-0 z-100 flex items-center justify-center">
      <GoBackButton />
      <article className="w-10/12 max-w-md flex flex-col gap-4 items-center">
        <ProfilePictureEditor />
        <ProfileDetailsEditor />
      </article>
    </section>,
    document.body
  );
};
export default ConfigurationUserScreen;
