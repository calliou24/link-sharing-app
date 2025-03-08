//styles
import { purpleGradientButton } from "../../../../constants/styles";

//type

//zustand

//hooks
import useHandleDetailsEditor from "./useHandleDetailsEditor";

const inputStyles = "w-full outline-none rounded bg-neutral-50 p-2";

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
      <div className={`${inputStyles} grid gap-1`}>
        <label className="text-neutral-400 text-xs">Name</label>
        <input
          className={`outline-none text-sm font-semibold`}
          value={updatedUserData.name}
          placeholder={""}
          spellCheck={false}
          name={"name"}
          onChange={handleChangeUserData}
        />
      </div>

      <div className={`${inputStyles} grid gap-1`}>
        <label className="text-neutral-400 text-xs">Email</label>
        <input
          className={`outline-none text-sm font-semibold`}
          value={updatedUserData.email}
          placeholder={""}
          spellCheck={false}
          name={"email"}
          onChange={handleChangeUserData}
        />
      </div>

      <div className={`${inputStyles} grid gap-1`}>
        <label className="text-neutral-400 text-xs">Bio</label>

        <textarea
          className={`outline-none text-sm font-semibold resize-none`}
          value={updatedUserData.bio}
          placeholder={""}
          spellCheck={false}
          name={"bio"}
          onChange={handleChangeUserData}
          rows={3}
        />
      </div>

      <footer className="mt-5 w-full">
        <button
          className={`${purpleGradientButton} cursor-pointer font-semibold px-5 w-full h-10`}
          onClick={handleUpdateUserUpdatedData}
        >
          Update Profile
        </button>
      </footer>
    </form>
  );
};

export default ProfileDetailsEditor;
