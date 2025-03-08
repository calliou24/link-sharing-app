export default function SectionTitle({
  sectionTitle,
  className = "",
}: {
  sectionTitle: string;
  className?: string;
}) {
  return (
    <div className="relative flex items-center justify-center w-full">
      <div
        className="absolute w-full bg-neutral-300"
        style={{ height: 1, top: "calc(50% + 2px)" }}
      />
      <p
        className={`w-fit text-center text-neutral-400 text-lg z-10 relative bg-white px-2 ${className}`}
      >
        {sectionTitle}
      </p>
    </div>
  );
}
