//react
import { createPortal } from "react-dom";

//motion
import { motion } from "framer-motion";

//icons
import TextIcon from "../../assets/component-icons/TextIcon";
import LinkIcon from "../../assets/component-icons/LinkIcon";

//styles
import {
  socialMediaColors,
  socialMediaIcons,
} from "../../constants/social-media";

//types
import { LinkType } from "../../types/link";

const contentTypeButtonStyle =
  "flex flex-col items-center gap-4 justify-center border border-neutral-200 rounded-lg p-4 w-40 h-40 cursor-pointer hover:shadow-sm";

const socialMediaTypesList = Object.keys(socialMediaIcons);

const ConfigurationLinkScreen = () => {
  return createPortal(
    <div className="fixed w-screen h-screen bg-white top-0 left-0 overflow-auto">
      <section className="flex flex-col items-center justify-center gap-10 min-h-screen">
        <header>
          <h1 className="text-center text-4xl font-bold">
            What type of content are you sharing? 🍁
          </h1>
        </header>
        <article className="flex items-center gap-6">
          <div className={`${contentTypeButtonStyle} `}>
            <LinkIcon className="w-12 h-12" />
            Link
          </div>
          <div className={`${contentTypeButtonStyle} `}>
            <TextIcon className="w-12 h-12" />
            Text
          </div>
        </article>
      </section>
      <section className="flex flex-col items-center justify-center gap-10 min-h-screen">
        <h1 className="text-center text-4xl font-bold">
          {" "}
          Lets set up your link 🍁
        </h1>
        <form
          className="flex flex-col gap-6 w-10/12 max-w-lg"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="text"
            placeholder="Link Title"
            className="rounded border border-neutral-200 p-2 w-full"
          />
          <input
            type="text"
            placeholder="Link URL"
            className="rounded border border-neutral-200 p-2 w-full"
          />
        </form>
      </section>
      <section className="flex flex-col items-center justify-center gap-10 min-h-screen w-full">
        <h1 className="text-center text-4xl font-bold ">Choose an icon 🍁</h1>
        <input
          placeholder="Search for social media apps"
          className="w-10/12 max-w-lg rounded bg-neutral-100 p-2"
        />

        <article className="flex flex-col gap-4">
          <p className="font-semibold text-xl flex items-center justify-between">
            Social Apps 🫂
            <button className="underline font-semibold text-purple-800 text-lg cursor-pointer">
              more
            </button>
          </p>
          <ul className="flex items-center gap-4 w-auto max-w-2xl overflow-x-auto">
            {socialMediaTypesList.map((type, index: number) => (
              <motion.li
                key={index}
                className="grid place-items-center rounded-lg min-w-25 h-25 cursor-pointer bg-neutral-200 "
                onClick={() => console.log(type)}
                //   whileHover={{ borderRadius: "100%", speed: 0.1 }}
              >
                <span
                  style={{
                    background: socialMediaColors?.[type as LinkType],
                  }}
                  className="p-5 rounded-3xl flex items-center justify-center"
                >
                  <img
                    className="w-full h-full"
                    src={socialMediaIcons?.[type]}
                    alt="social media"
                  />
                </span>
                {/* <p className="font-semibold lowercase">{type}</p> */}
              </motion.li>
            ))}
          </ul>
        </article>
      </section>
    </div>,
    document.body
  );
};

export default ConfigurationLinkScreen;
