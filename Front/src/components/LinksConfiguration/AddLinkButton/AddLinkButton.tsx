import { useContext } from "react";
import { LinkConfigurationContext } from "../../../context/LinkConfigurationContext";

const AddLinkButton = () => {
  const { handleAddLink } = useContext(LinkConfigurationContext);
  return (
    <button
      onClick={() => handleAddLink()}
      className=" text-purple-500 border-1 w-full mt-8 rounded py-2 font-semibold cursor-pointer "
    >
      + Add new link
    </button>
  );
};

export default AddLinkButton;
