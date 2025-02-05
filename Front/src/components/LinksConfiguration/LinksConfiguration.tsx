import { useContext } from "react";

//types

//components
import LivePreview from "../LivePreview/LivePreview";

//context
import { LinkConfigurationContext } from "../../context/LinkConfigurationContext";
import AddLinkButton from "./AddLinkButton/AddLinkButton";
import CustomizableLinkList from "./CustomizableLinkList/CustomizableLinkList";

const LinksConfiguration = () => {
  const { configurationLinks } = useContext(LinkConfigurationContext);

  return (
    <article
      className="grid grid-cols-2 col-span-2 gap-4"
      style={{ height: "100%", maxHeight: "calc(90vh - 4rem - 2.5rem)" }}
    >
      <section
        className="bg-white p-10 rounded-xl overflow-y-auto"
        style={{ maxHeight: "inherit" }}
      >
        <LivePreview links={configurationLinks} />
      </section>
      <section
        className="flex flex-col bg-white px-10 rounded-xl overflow-y-auto"
        style={{ maxHeight: "inherit" }}
      >
        {/* <LinkTypeSelectorModal /> */}
        <header className=" py-10 sticky top-0 bg-white z-50">
          <h2 className="text-3xl">Customize your links</h2>
          <p className="text-neutral-400 text-md">
            Add/Edit/Remove links below then share your links with the world.
          </p>
          <AddLinkButton />
        </header>
        <CustomizableLinkList />
      </section>
    </article>
  );
};

export default LinksConfiguration;
