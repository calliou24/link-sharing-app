//styles
import { purpleGradientButton } from "../../../constants/styles";
import { useUserStore } from "../../../store/useUserStore";

//zustand

//hooks
import useHandleDetailsEditor from "./useHandleDetailsEditor";

const inputStyles = "text-center outline-none w-full";

const ProfileDetailsEditor = () => {
  const { user } = useUserStore();

  const { updatedUserData, handleChangeUserData, handleUpdateUserUpdatedData } =
    useHandleDetailsEditor({
      user,
    });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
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
