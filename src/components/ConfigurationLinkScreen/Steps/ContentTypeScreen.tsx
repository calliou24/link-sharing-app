import { useCallback, useContext } from "react";

//icons
import LinkIcon from "../../../assets/component-icons/LinkIcon";
import TextIcon from "../../../assets/component-icons/TextIcon";

//context
import { ConfigurationLinkScreenContext } from "../../../context/ConfigurationLinkScreenContext/ConfigurationLinkScreenContext";

//types
import {
  StepsEnum,
  TypeOfContentEnum,
} from "../../../types/configuration-link";

const contentTypeButtonStyle =
  "flex flex-col items-center gap-4 justify-center border border-neutral-200 rounded-lg p-4 w-40 h-40 cursor-pointer hover:shadow-sm";

const ContentTypeScreen = () => {
  const { handleChangeStep } = useContext(ConfigurationLinkScreenContext);

  const handleClickOnContentType = useCallback(
    (contentType: TypeOfContentEnum) => {
      handleChangeStep(StepsEnum.SETUP_LINK_SCREEN);
    },
    []
  );

  return (
    <section className="flex flex-col items-center justify-center gap-10 min-h-screen">
      <header>
        <h1 className="text-center text-4xl font-bold">
          What type of content are you sharing?
        </h1>
      </header>
      <article className="flex items-center gap-6">
        <button
          onClick={() =>
            handleClickOnContentType(TypeOfContentEnum.CONTENT_LINK_TYPE)
          }
          className={`${contentTypeButtonStyle} `}
        >
          <LinkIcon className="w-12 h-12" />
          Link
        </button>
        <button
          onClick={() =>
            handleClickOnContentType(TypeOfContentEnum.CONTENT_TEXT_TYPE)
          }
          className={`${contentTypeButtonStyle} `}
        >
          <TextIcon className="w-12 h-12" />
          Text
        </button>
      </article>
    </section>
  );
};

export default ContentTypeScreen;
