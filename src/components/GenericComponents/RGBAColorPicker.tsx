import { RgbaStringColorPicker } from "react-colorful";

type RGBAColorPickerType = {
  color: string;
  onChange: (color: string) => void;
  className?: string;
};

const RGBAColorPicker = ({
  color,
  onChange,
  className,
}: RGBAColorPickerType) => {
  return (
    <RgbaStringColorPicker
      onChange={onChange}
      color={color}
      style={{
        width: "100%",
      }}
      className={className}
    />
  );
};

export default RGBAColorPicker;
