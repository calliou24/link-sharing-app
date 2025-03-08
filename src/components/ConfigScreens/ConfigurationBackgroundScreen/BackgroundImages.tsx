//styles
import { purpleGradientButton } from "../../../constants/styles";

//icons
import UploadFileIcon from "../../../assets/component-icons/UploadFileIcon";

//constants
import { backgroundImages } from "../../../constants/images";

type BackgroundImagesPropTypes = {
  handleUploadBackgroundFile: (e: React.ChangeEvent<HTMLInputElement>) => void;
  backgroundImage: string;
  handleSelectImagePreset: (tag: string) => void;
};

export default function BackgroundImages({
  handleUploadBackgroundFile,
  backgroundImage,
  handleSelectImagePreset,
}: BackgroundImagesPropTypes) {
  return (
    <ul
      className="w-full grid gap-5"
      style={{
        gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
        minHeight: 320,
      }}
    >
      <li
        className={`${purpleGradientButton} aspect-3/2 w-full shadow flex flex-col items-center justify-center gap-2 relative`}
      >
        <UploadFileIcon className="w-10 h-10" />
        <p className="font-semibold">Upload an Image</p>
        <input
          className="absolute top-0 left-0 opacity-0 w-full h-full cursor-pointer"
          type="file"
          onChange={handleUploadBackgroundFile}
        />
      </li>
      {backgroundImages.map((image, index) => {
        return (
          <li
            key={"image-preset-" + index + "-" + image.tag}
            className={`overflow-hidden aspect-3/2 w-full cursor-pointer rounded border-4  ${
              backgroundImage === image.tag
                ? " border-4 border-purple-300 "
                : " border-transparent "
            }`}
            onClick={() => handleSelectImagePreset(image.tag)}
          >
            <img src={image.image} className="cover w-full h-full rounded" />
          </li>
        );
      })}
    </ul>
  );
}
