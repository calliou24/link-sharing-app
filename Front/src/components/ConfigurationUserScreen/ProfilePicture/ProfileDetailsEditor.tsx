import { purpleGradientButton } from "../../../constants/styles";

const inputStyles = "text-center outline-none w-full";

const ProfileDetailsEditor = () => {
  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="w-full flex flex-col gap-4"
    >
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

      <footer>
        <button
          className={`${purpleGradientButton} cursor-pointer font-semibold px-5 w-fit h-10`}
        >
          Save
        </button>
      </footer>
    </form>
  );
};

export default ProfileDetailsEditor;
