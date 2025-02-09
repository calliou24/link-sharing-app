import { purpleGradientButton } from "../../../constants/styles";
import { LinkEnum } from "../../../types/link";
import PreviewedLink from "../../LivePreview/PreviewedLink";

const LinkConfigurationPreview = () => {
  return (
    <section className="flex flex-col items-center justify-center gap-10 h-screen w-screen ">
      <article className="flex flex-col gap-15  w-96 pb-20 relative">
        <PreviewedLink
          link={{
            id: 1,
            title: "Instagram",
            url: "https://www.instagram.com/",
            type: LinkEnum.ONLYFANS,
          }}
        />
      </article>
      <button className={`${purpleGradientButton} font-semibold w-40 h-10`}>
        Finish
      </button>
    </section>
  );
};

export default LinkConfigurationPreview;
