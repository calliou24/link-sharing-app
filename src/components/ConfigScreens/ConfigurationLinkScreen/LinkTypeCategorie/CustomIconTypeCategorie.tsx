import { useContext } from "react";

//context
import { ConfigurationLinkScreenContext } from "../../../../context/ConfigurationLinkScreenContext/ConfigurationLinkScreenContext";

//types
import { LinkEnum } from "../../../../types/link";
import { StepsEnum } from "../../../../types/configuration-link";

//utils
import { blobToBase64 } from "../../../../utils/file";

//icons
import UploadFileIcon from "../../../../assets/component-icons/UploadFileIcon";

//styles
import { bgGradientPurple } from "../../../../constants/styles";

type CategoriePropsType = {
  linkType: LinkEnum;
};

const CustomIconTypeCategorie = ({ linkType }: CategoriePropsType) => {
  const { handleUpdateLinkConfiguration, handleChangeStep } = useContext(
    ConfigurationLinkScreenContext
  );

  const handleUploadFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!(file instanceof Blob)) return;
    if (file.size <= 0) return;

    const b64File = await blobToBase64(file);

    handleUpdateLinkConfiguration([
      {
        property: "customIcon",
        value: b64File,
      },
      {
        property: "type",
        value: linkType,
      },
    ]);

    handleChangeStep(StepsEnum.LINK_CONFIGURATION_PREVIEW);
  };

  return (
    <div
      className={`${bgGradientPurple} w-full h-full flex items-center justify-center relative rounded-lg`}
      // onClick={() => onSelectIcon(linkType)}
    >
      <input
        type="file"
        className="opacity-0 absolute w-full h-full z-10 cursor-pointer"
        onChange={handleUploadFile}
      />
      <UploadFileIcon className="text-white w-6/12 h-6/12" />
    </div>
  );
};

export default CustomIconTypeCategorie;
