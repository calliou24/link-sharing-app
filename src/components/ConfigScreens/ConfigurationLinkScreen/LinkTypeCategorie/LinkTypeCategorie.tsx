import { useContext } from "react";

//Types
import { LinkEnum } from "../../../../types/link";
import { StepsEnum } from "../../../../types/configuration-link";

//Components
import RenderIconByType from "../../../RenderIconByType/RenderIconByType";

//constants
import { titleByCategorie } from "../../../../constants/categories";

//context
import { ConfigurationLinkScreenContext } from "../../../../context/ConfigurationLinkScreenContext/ConfigurationLinkScreenContext";

//components
import CustomIconTypeCategorie from "./CustomIconTypeCategorie";

//styles
import { bgGradientPurple } from "../../../../constants/styles";
import SectionTitle from "../../../SectionTitle/SectionTitle";

const socialIconWrapperClassName =
  "shadow-sm relative grid place-items-center cursor-pointer bg-neutral-100 rounded-lg w-full h-full";

type CategoriePropsType = {
  linkType: LinkEnum;
};

const LinkTypeCategorie = ({ linkType }: CategoriePropsType) => {
  const { handleUpdateLinkConfiguration, handleChangeStep } = useContext(
    ConfigurationLinkScreenContext
  );

  const handleSelectLinkIconType = () => {
    handleUpdateLinkConfiguration([
      {
        property: "type",
        value: linkType,
      },
      {
        property: "customIcon",
        value: "",
      },
    ]);
    handleChangeStep(StepsEnum.LINK_CONFIGURATION_PREVIEW);
  };
  return (
    <div
      className={socialIconWrapperClassName}
      onClick={handleSelectLinkIconType}
    >
      <RenderIconByType
        JSXElementProps={{
          className: "w-6/12 h-6/12",
        }}
        type={linkType}
      />
      {/* <p className="absolute  bottom-[-30px] text-neutral-700 text-md">
        {linkType.toLowerCase()}
      </p> */}
    </div>
  );
};

type LinksCategoriesListPropsType = {
  categorie: LinkEnum[];
  categorieType?: string;
};

const LinksCategoriesList = ({
  categorie,
  categorieType,
}: LinksCategoriesListPropsType) => {
  const { linkConfiguration } = useContext(ConfigurationLinkScreenContext);

  const categorieTitle = !categorieType
    ? titleByCategorie.SOCIAL_CATEGORIE_KEY
    : titleByCategorie[categorieType];

  return (
    <div>
      <SectionTitle sectionTitle={categorieTitle} />
      <ul
        className="mt-5 grid gap-10 gap-y-12"
        style={{
          gridTemplateColumns: "repeat(auto-fill, minmax(100px, 1fr))",
        }}
      >
        {categorie.map((type, index: number) => {
          return (
            <li
              key={"social-app-categorie-item-" + index}
              className={`
                flex flex-col items-center justify-center gap-4 
                aspect-square
                transition-all
                hover:rotate-6
                ${
                  type === linkConfiguration?.type
                    ? "p-1 " + bgGradientPurple
                    : ""
                }
                cursor-pointer
                rounded-lg 
                `}
            >
              {type === LinkEnum.OTHER ? (
                <CustomIconTypeCategorie linkType={type} />
              ) : (
                <LinkTypeCategorie linkType={type} />
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default LinksCategoriesList;
