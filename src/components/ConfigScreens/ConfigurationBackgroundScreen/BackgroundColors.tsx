import { useState } from "react";
import ColorInput from "../../GenericComponents/ColorInput";

type BackgroundColorsPropTypes = {
  backgroundColor: string;
  textColor: string;
  onChangeBackground: (color: string) => void;
  onChangeText: (color: string) => void;
};

export default function BackgroundColors({
  backgroundColor,
  textColor,
  onChangeBackground = () => {},
  onChangeText = () => {},
}: BackgroundColorsPropTypes) {
  const [openPicker, setOpenPicker] = useState("");

  return (
    <div className="flex flex-col w-full gap-3">
      <ColorInput
        openPicker={openPicker === "background"}
        value={backgroundColor}
        onChange={(value) => onChangeBackground(value)}
        handleOpenPicker={() => setOpenPicker("background")}
        handleClosePicker={() => setOpenPicker("")}
        label="Background color"
      />
      <ColorInput
        openPicker={openPicker === "text"}
        value={textColor}
        onChange={(value) => onChangeText(value)}
        handleOpenPicker={() => setOpenPicker("text")}
        handleClosePicker={() => setOpenPicker("")}
        label="Text color"
      />
    </div>
  );
}
