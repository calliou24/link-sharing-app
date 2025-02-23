//components
import LinksCategoriesList from "../LinkTypeCategorie/LinkTypeCategorie";

//types
import { linksIdentifiedWithTag } from "../../../../types/link";

//constants
import {
  CUSTOM_CATEGORIE_KEY,
  SOCIAL_CATEGORIE_KEY,
  STREAMING_CATEGORIE_KEY,
  WORK_CATEGORIE_KEY,
} from "../../../../constants/categories";

const IconTypeScreen = () => {
  return (
    <section className="flex flex-col items-center justify-center gap-10 min-h-screen w-full pb-20">
      <h1 className="text-center text-4xl font-bold mt-20 ">Choose an icon</h1>

      <article className="flex flex-col gap-15 w-10/12 max-w-3xl pb-20">
        <LinksCategoriesList
          categorie={linksIdentifiedWithTag.custom}
          categorieType={CUSTOM_CATEGORIE_KEY}
        />
        <LinksCategoriesList
          categorie={linksIdentifiedWithTag.social}
          categorieType={SOCIAL_CATEGORIE_KEY}
        />
        <LinksCategoriesList
          categorie={linksIdentifiedWithTag.streaming}
          categorieType={STREAMING_CATEGORIE_KEY}
        />
        <LinksCategoriesList
          categorie={linksIdentifiedWithTag.work}
          categorieType={WORK_CATEGORIE_KEY}
        />
      </article>
    </section>
  );
};

export default IconTypeScreen;
