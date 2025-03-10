import { useContext } from "react";

//types
import { StepsEnum } from "../../../../types/configuration-link";

//context
import { ConfigurationLinkScreenContext } from "../../../../context/ConfigurationLinkScreenContext/ConfigurationLinkScreenContext";

//styles
import { purpleGradientButton } from "../../../../constants/styles";
import InputWithLabel from "../../../GenericComponents/InputWithLabel";
import toast from "react-hot-toast";

const SetupLinkScreen = () => {
  const { linkConfiguration, handleUpdateLinkConfiguration, handleChangeStep } =
    useContext(ConfigurationLinkScreenContext);

  const handleValidateLinkData = () => {
    if (!linkConfiguration.title || !linkConfiguration.url) {
      return toast.error("Please fill all the fields");
    }

    handleChangeStep(StepsEnum.ICON_TYPE_SCREEN);
  };

  return (
    <section className="flex flex-col items-center justify-center gap-5 w-full">
      <h1 className="text-center text-3xl font-bold"> Set up your link</h1>
      <form
        className="flex flex-col gap-6 w-full"
        onSubmit={(e) => e.preventDefault()}
      >
        <InputWithLabel
          containerProps={{
            className: "w-full",
          }}
          inputProps={{
            value: linkConfiguration.title,
            spellCheck: false,
            // type="text",
            name: "name",
            onChange: (e) =>
              handleUpdateLinkConfiguration([
                {
                  property: "title",
                  value: e.target.value,
                },
              ]),
          }}
          label={"Link Title"}
        />
        <InputWithLabel
          containerProps={{
            className: "w-full",
          }}
          inputProps={{
            value: linkConfiguration.url,
            spellCheck: false,
            // type="text",
            name: "name",
            onChange: (e) =>
              handleUpdateLinkConfiguration([
                {
                  property: "url",
                  value: e.target.value,
                },
              ]),
          }}
          label={"Link URL"}
        />
      </form>
      <footer className=" flex justify-center gap-4 w-full">
        <button
          className={`${purpleGradientButton} h-10 cursor-pointer font-semibold w-full rounded-full cursor-pointer`}
          onClick={() => handleValidateLinkData()}
        >
          Next
        </button>
      </footer>
    </section>
  );
};

export default SetupLinkScreen;
