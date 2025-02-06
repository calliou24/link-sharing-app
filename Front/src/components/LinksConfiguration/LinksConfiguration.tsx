//components
import LivePreview from "../LivePreview/LivePreview";

const LinksConfiguration = () => {
  return (
    <article
      className="grid col-span-2 gap-4"
      style={{
        height: "100%",
      }}
    >
      <section
        className="bg-white p-10 rounded-xl overflow-y-auto"
        style={{ maxHeight: "inherit" }}
      >
        <LivePreview />
      </section>
    </article>
  );
};

export default LinksConfiguration;
