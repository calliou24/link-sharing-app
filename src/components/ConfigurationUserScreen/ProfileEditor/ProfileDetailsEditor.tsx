import { useCallback, useContext } from "react";
//styles
import { purpleGradientButton } from "../../../constants/styles";

//zustand
import { useUserStore } from "../../../store/store";

//hooks
import useHandleDetailsEditor from "./useHandleDetailsEditor";
import { UserType } from "../../../types/user";
import { ScreenStateContext } from "../../../context/ScreensStateContext/ScreenStateContext";

const inputStyles = "text-center outline-none w-full";

const ProfileDetailsEditor = () => {
  const { user, handleUpdateUser } = useUserStore();

  const { handleCloseConfigurationUserScreen } = useContext(ScreenStateContext);

  const handleUpdateAndUploadUserData = useCallback((updatedUser: UserType) => {
    handleUpdateUser(updatedUser);
    handleCloseConfigurationUserScreen();
  }, []);

  const { updatedUserData, handleChangeUserData, handleUpdateUserUpdatedData } =
    useHandleDetailsEditor({
      user,
      handleUpdate: handleUpdateAndUploadUserData,
    });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        handleUpdateUserUpdatedData();
      }}
      className="w-full flex flex-col items-center gap-4"
    >
      <input
        className={`${inputStyles} text-5xl font-bold`}
        defaultValue={user.name}
        value={updatedUserData.name}
        spellCheck={false}
        name="name"
        onChange={handleChangeUserData}
      />
      <input
        className={`${inputStyles} text-neutral-600`}
        defaultValue={user.email}
        name="email"
        value={updatedUserData.email}
        onChange={handleChangeUserData}
      />
      <input
        className={`${inputStyles} text-neutral-600`}
        defaultValue={user.bio}
        name="bio"
        value={updatedUserData.bio}
        onChange={handleChangeUserData}
      />

      <footer className="mt-5">
        <button
          className={`${purpleGradientButton} cursor-pointer font-semibold px-5 w-fit h-10`}
          onClick={handleUpdateUserUpdatedData}
        >
          Save
        </button>
      </footer>
    </form>
  );
};

export default ProfileDetailsEditor;
