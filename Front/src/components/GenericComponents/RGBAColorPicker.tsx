import { RgbaStringColorPicker } from "react-colorful";

type RGBAColorPickerType = {
  color: string;
  onChange: (color: string) => void;
};

const RGBAColorPicker = ({ color, onChange }: RGBAColorPickerType) => {
  return (
    <RgbaStringColorPicker
      onChange={onChange}
      color={color}
      style={{
        width: "100%",
      }}
    />
  );
};

export default RGBAColorPicker;
