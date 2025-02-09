import { motion } from "framer-motion";
import TrashIcon from "../../assets/component-icons/TrashIcon";
import { LinkConfigurationContext } from "../../context/LinkConfigurationContext";
import { useContext, useState } from "react";
import { purpleGradientButton } from "../../constants/styles";

type DeleteLinkPropsType = {
  linkId: number;
};

const DeleteLink = ({ linkId }: DeleteLinkPropsType) => {
  const [showConfirmation, setShowConfirmation] = useState(false);

  const { handleDeleteLink } = useContext(LinkConfigurationContext);

  return (
    <div className=" relative flex items-center justify-center right-[-0.5rem]">
      <TrashIcon
        onClick={() => setShowConfirmation(true)}
        className="w-5 h-5 cursor-pointer "
      />
      {showConfirmation && (
        <div className="bg-white shadow-sm p-5 flex items-center justify-center gap-4 absolute top-[-5.5em] left-[-13rem] z-10">
          <button
            onClick={() => setShowConfirmation(false)}
            className="bg-white border border-neutral-300 w-20 h-10 rounded cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              handleDeleteLink(linkId);
              setShowConfirmation(false);
            }}
            className={`${purpleGradientButton} w-20 h-10 cursor-pointer`}
          >
            Confirm
          </button>
        </div>
      )}
    </div>
  );
};

export default DeleteLink;
