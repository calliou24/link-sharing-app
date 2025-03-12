//styles
import { purpleGradientButton } from "../../../../constants/styles";
import InputWithLabel from "../../../GenericComponents/InputWithLabel";
import Loader from "../../../Loader/Loader";

//type

//zustand

//hooks
import useHandleDetailsEditor from "./useHandleDetailsEditor";

const ProfileDetailsEditor = () => {
  const {
    updatedUserData,
    handleChangeUserData,
    handleUpdateUserUpdatedData,
    loading,
  } = useHandleDetailsEditor();

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
      }}
      className="w-full flex items-center flex-col gap-4 mt-5"
    >
      <InputWithLabel
        containerProps={{
          className: "w-full",
        }}
        inputProps={{
          value: updatedUserData.name,

          spellCheck: false,
          name: "name",
          onChange: handleChangeUserData,
        }}
        label={"Name"}
      />
      <InputWithLabel
        containerProps={{
          className: "w-full",
        }}
        inputProps={{
          value: updatedUserData.email,

          spellCheck: false,
          name: "email",
          onChange: handleChangeUserData,
        }}
        label={"Email"}
      />

      <InputWithLabel
        containerProps={{
          className: "w-full",
        }}
        textAreaProps={{
          value: updatedUserData.bio,
          spellCheck: false,
          name: "bio",
          onChange: handleChangeUserData,
          rows: 4,
        }}
        label={"Bio"}
        useTextArea={true}
      />

      <footer className="mt-2 w-full">
        <button
          className={`${purpleGradientButton} cursor-pointer font-semibold px-5 w-full h-10 rounded-full flex items-center justify-center`}
          onClick={handleUpdateUserUpdatedData}
        >
          {loading ? <Loader /> : "Update Profile"}
        </button>
      </footer>
    </form>
  );
};

export default ProfileDetailsEditor;
