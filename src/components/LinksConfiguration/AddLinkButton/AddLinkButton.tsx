import { useContext } from "react";
import { LinkConfigurationContext } from "../../../context/LinkConfigurationContext/LinkConfigurationContext";

const AddLinkButton = (
  buttonHTMLProps: React.ComponentPropsWithoutRef<"button">
) => {
  const { handleAddLink } = useContext(LinkConfigurationContext);
  return (
    <button
      onClick={() => handleAddLink()}
      className=" text-purple-500 border-1 w-full rounded py-2 font-semibold cursor-pointer h-11 "
      {...buttonHTMLProps}
    >
      + Add new link
    </button>
  );
};

export default AddLinkButton;
