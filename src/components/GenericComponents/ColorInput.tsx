//components
import InputWithLabel from "./InputWithLabel";
import { HexAlphaColorPicker } from "react-colorful";
import OutsideClickHandler from "react-outside-click-handler";

export default function ColorInput({
  label,
  containerProps,
  value,
  onChange = () => {},

  openPicker = false,
  handleClosePicker = () => {},
  handleOpenPicker = () => {},
}: {
  label: string;
  value?: string;
  onChange?: (color: string) => void;
  containerProps?: React.HTMLAttributes<HTMLDivElement>;
  openPicker?: boolean;
  handleClosePicker?: () => void;
  handleOpenPicker?: () => void;
}) {
  return (
    <div
      {...containerProps}
      className={`flex items-center gap-1 relative ${containerProps?.className}`}
    >
      <div
        className="w-16  h-14  rounded col-span-1 cursor-pointer border border-neutral-400"
        style={{
          backgroundColor: value,
        }}
        onClick={() => {
          if (openPicker) handleClosePicker();
          else handleOpenPicker();
        }}
      />
      {openPicker && (
        <div className="absolute top-5 left-5 ">
          <OutsideClickHandler
            onOutsideClick={() => {
              handleClosePicker();
            }}
          >
            <HexAlphaColorPicker
              style={{ position: "relative", zIndex: 100 }}
              color={value}
              onChange={(color) => {
                onChange(color);
              }}
            />
          </OutsideClickHandler>
        </div>
      )}
      <InputWithLabel
        containerProps={{
          className: "overflow-hidden col-span-9 w-full",
        }}
        inputProps={{
          placeholder: "#000000",
          value,
          onChange: (e) => {
            onChange(e.target.value);
          },
        }}
        label={label}
      />
    </div>
  );
}
