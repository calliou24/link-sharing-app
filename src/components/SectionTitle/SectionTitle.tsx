export default function SectionTitle({
  sectionTitle,
}: {
  sectionTitle: string;
}) {
  return (
    <div className="relative flex items-center justify-center w-full">
      <div
        className="absolute w-full bg-neutral-300"
        style={{ height: 1, top: "calc(50% + 2px)" }}
      />
      <p className="w-fit text-center text-neutral-400 text-xl z-10 relative bg-white px-2">
        {sectionTitle}
      </p>
    </div>
  );
}
