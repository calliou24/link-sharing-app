import { createPortal } from "react-dom";
import GoBackButton from "../ConfigurationLinkScreen/Steps/GoBackButton";
import { purpleGradientButton } from "../../constants/styles";
import ProfilePictureEditor from "./ProfilePicture/ProfilePictureEditor";

const inputStyles = "text-center outline-none w-full";

const ConfigurationUserScreen = () => {
  return createPortal(
    <section className="fixed w-screen h-screen bg-white top-0 left-0 z-100 flex items-center justify-center">
      <GoBackButton />
      <article className="w-10/12 max-w-md flex flex-col gap-4 items-center">
        <ProfilePictureEditor />
        <input
          className={`${inputStyles} text-5xl font-bold`}
          defaultValue={"Juanito"}
          spellCheck={false}
        />
        <input
          className={`${inputStyles} text-neutral-600`}
          defaultValue={"juanito@mail.com"}
        />
        <input
          className={`${inputStyles} text-neutral-600`}
          defaultValue={"See all my links, and visit my profiles"}
        />

        <footer className="mt-4">
          <button
            className={`${purpleGradientButton} cursor-pointer font-semibold px-5 w-fit h-10`}
          >
            Save
          </button>
        </footer>
      </article>
    </section>,
    document.body
  );
};
export default ConfigurationUserScreen;
