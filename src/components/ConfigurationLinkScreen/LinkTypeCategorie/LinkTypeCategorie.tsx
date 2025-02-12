import { useCallback, useContext, useMemo } from "react";

//Types
import { LinkEnum } from "../../../types/link";
import { StepsEnum } from "../../../types/configuration-link";

//Components
import { motion } from "framer-motion";
import RenderIconByType from "../RenderIconByType";

//constants
import {
  SOCIAL_CATEGORIE_KEY,
  STREAMING_CATEGORIE_KEY,
  WORK_CATEGORIE_KEY,
} from "../../../constants/categories";

//context
import { ConfigurationLinkScreenContext } from "../../../context/ConfigurationLinkScreenContext/ConfigurationLinkScreenContext";

type LinkTypeCategoriePropsType = {
  linkType: LinkEnum;
};

const LinkTypeCategorie = ({ linkType }: LinkTypeCategoriePropsType) => {
  return (
    <motion.div className="relative grid place-items-center cursor-pointer bg-neutral-100 rounded-lg w-full h-full">
      <RenderIconByType
        JSXElementProps={{
          className: "w-6/12 h-6/12",
        }}
        type={linkType}
      />
      {/* <p className="absolute  bottom-[-30px] text-neutral-700 text-md">
        {linkType.toLowerCase()}
      </p> */}
    </motion.div>
  );
};

type LinksCategoriesListPropsType = {
  categorie: LinkEnum[];
  categorieType?: string;
};

const titleByCategorie: { [key: string]: string } = {
  [SOCIAL_CATEGORIE_KEY]: "social",
  [STREAMING_CATEGORIE_KEY]: "streaming",
  [WORK_CATEGORIE_KEY]: "work",
};

const LinksCategoriesList = ({
  categorie,
  categorieType,
}: LinksCategoriesListPropsType) => {
  const { linkConfiguration, handleChangeStep, handleUpdateLinkConfiguration } =
    useContext(ConfigurationLinkScreenContext);

  const categorieTitle = useMemo(() => {
    if (!categorieType) return titleByCategorie.SOCIAL_CATEGORIE_KEY;

    return titleByCategorie[categorieType];
  }, [categorieType]);

  const handleSelectLinkIconType = useCallback((type: LinkEnum) => {
    handleUpdateLinkConfiguration({
      property: "type",
      value: type,
    });
    handleChangeStep(StepsEnum.LINK_CONFIGURATION_PREVIEW);
  }, []);

  return (
    <div>
      <div className="relative flex items-center justify-center">
        <div
          className="absolute w-full bg-neutral-300"
          style={{ height: 1, top: "calc(50% + 2px)" }}
        />
        <p className="w-fit text-center text-neutral-400 text-xl z-10 relative bg-white px-2">
          {categorieTitle}
        </p>
      </div>
      <ul
        className="mt-5 grid gap-10 gap-y-12"
        style={{ gridTemplateColumns: "repeat(auto-fill, minmax(100px, 1fr))" }}
      >
        {categorie.map((type, index: number) => {
          return (
            <li
              key={"social-app-categorie-item-" + index}
              className={`
                flex flex-col gap-4 
                aspect-square
                transition-all
                hover:rotate-6
                ${
                  type === linkConfiguration?.type
                    ? "p-1 rotate-6 bg-gradient-to-r from-purple-500 via-purple-600 to-purple-700 rounded-lg shadow-purple-500/50 "
                    : ""
                }`}
              onClick={() => handleSelectLinkIconType(type)}
              // style={{
              //   border:
              //     type === linkConfiguration.type
              //       ? "2px solid #ff0000"
              //       : "2px solid transparent",
              // }}
            >
              <LinkTypeCategorie linkType={type} />
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default LinksCategoriesList;
