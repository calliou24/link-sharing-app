//styles
import { purpleGradientButton } from "../../../../constants/styles";

//type

//zustand

//hooks
import useHandleDetailsEditor from "./useHandleDetailsEditor";

const inputStyles = "w-full outline-none rounded border border-neutral-200 p-2";

const ProfileDetailsEditor = () => {
  const { updatedUserData, handleChangeUserData, handleUpdateUserUpdatedData } =
    useHandleDetailsEditor();

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
      }}
      className="w-full flex items-center flex-col gap-4"
    >
      <input
        className={`${inputStyles}`}
        value={updatedUserData.name}
        placeholder={"Name"}
        spellCheck={false}
        name={"name"}
        onChange={handleChangeUserData}
      />
      <input
        className={`${inputStyles}`}
        value={updatedUserData.email}
        placeholder={"Email"}
        spellCheck={false}
        name={"email"}
        onChange={handleChangeUserData}
      />
      <textarea
        className={`${inputStyles} resize-none`}
        value={updatedUserData.bio}
        placeholder={"Bio"}
        spellCheck={false}
        name={"bio"}
        onChange={handleChangeUserData}
        rows={5}
      />
      <footer className="mt-5">
        <button
          className={`${purpleGradientButton} cursor-pointer font-semibold px-5 w-fit h-10`}
          onClick={handleUpdateUserUpdatedData}
        >
          Update Profile
        </button>
      </footer>
    </form>
  );
};

export default ProfileDetailsEditor;
