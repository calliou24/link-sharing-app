//styles
import { purpleGradientButton } from "../../../constants/styles";

//icons
import UploadFileIcon from "../../../assets/component-icons/UploadFileIcon";

//constants
import { backgroundImages } from "../../../constants/images";
import { isBase64 } from "../../../utils/validations";
import CloseIcon from "../../../assets/component-icons/CloseIcon";
import { NONE_KEY } from "../../../constants/common";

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
  const useBase64 = isBase64(backgroundImage);
  return (
    <ul
      className="w-full grid gap-5"
      style={{
        gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
        minHeight: 320,
      }}
    >
      <li
        className={`
          aspect-3/2
                flex flex-col items-center justify-center gap-4 
                transition-all
                cursor-pointer
                rounded 
                bg-neutral-200
                text-neutral-500
                relative
                ${
                  backgroundImage === NONE_KEY
                    ? " border-4 border-purple-300 "
                    : " border-transparent "
                }
                `}
        onClick={() => handleSelectImagePreset(NONE_KEY)}
      >
        <CloseIcon className="w-5/12 h-5/12 " />
      </li>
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
      {useBase64 && (
        <li
          className={`overflow-hidden aspect-3/2 w-full cursor-pointer rounded border-4  ${
            useBase64 ? " border-4 border-purple-300 " : " border-transparent "
          }`}
        >
          <img
            src={backgroundImage}
            alt="background-image-preview"
            className=" w-full h-full flex items-center justify-center object-cover"
          />
        </li>
      )}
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
            <img
              src={image.image}
              className="object-cover w-full h-full rounded"
            />
          </li>
        );
      })}
    </ul>
  );
}
