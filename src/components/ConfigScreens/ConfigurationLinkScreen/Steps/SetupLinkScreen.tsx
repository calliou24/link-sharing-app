import { useContext } from "react";

//types
import { StepsEnum } from "../../../../types/configuration-link";

//context
import { ConfigurationLinkScreenContext } from "../../../../context/ConfigurationLinkScreenContext/ConfigurationLinkScreenContext";

//styles
import { purpleGradientButton } from "../../../../constants/styles";

const SetupLinkScreen = () => {
  const { linkConfiguration, handleUpdateLinkConfiguration, handleChangeStep } =
    useContext(ConfigurationLinkScreenContext);

  return (
    <section className="flex flex-col items-center justify-center gap-10 min-h-screen">
      <h1 className="text-center text-4xl font-bold"> Set up your link</h1>
      <form
        className="flex flex-col gap-6 w-10/12 max-w-lg"
        onSubmit={(e) => e.preventDefault()}
      >
        <input
          value={linkConfiguration.title}
          onChange={(e) =>
            handleUpdateLinkConfiguration([
              {
                property: "title",
                value: e.target.value,
              },
            ])
          }
          type="text"
          placeholder="Link Title"
          className="rounded border border-neutral-200 p-2 w-full"
        />
        <input
          value={linkConfiguration.url}
          onChange={(e) =>
            handleUpdateLinkConfiguration([
              {
                property: "url",
                value: e.target.value,
              },
            ])
          }
          type="text"
          placeholder="Link URL"
          className="rounded border border-neutral-200 p-2 w-full"
        />
      </form>
      <footer className=" flex justify-center gap-4 w-10/12 max-w-lg">
        <button
          className={`${purpleGradientButton} w-40 h-10 cursor-pointer font-semibold`}
          onClick={() => handleChangeStep(StepsEnum.ICON_TYPE_SCREEN)}
        >
          Next
        </button>
      </footer>
    </section>
  );
};

export default SetupLinkScreen;
