import RGBAColorPicker from "../../GenericComponents/RGBAColorPicker";

type BackgroundColorsPropTypes = {
  backgroundColor: string;
  onChange: (color: string) => void;
};

export default function BackgroundColors({
  backgroundColor,
  onChange,
}: BackgroundColorsPropTypes) {
  return (
    <div
      className="grid w-full gap-2"
      style={{ minHeight: 320, maxWidth: 550 }}
    >
      <div
        className="rounded h-full w-full border border-neutral-300 shadow"
        style={{ background: backgroundColor }}
      />
      <RGBAColorPicker
        color={backgroundColor}
        onChange={onChange}
        className="shadow"
      />
    </div>
  );
}
