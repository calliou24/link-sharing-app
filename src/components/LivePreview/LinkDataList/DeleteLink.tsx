import TrashIcon from "../../../assets/component-icons/TrashIcon";
import { useState } from "react";
import { purpleGradientButton } from "../../../constants/styles";
import { useLinksStore } from "../../../store/useLinksStore";
import { useUserStore } from "../../../store/useUserStore";
import { api_deleteUserLink } from "../../../api/api_links";

type DeleteLinkPropsType = {
  linkId: number;
};

const DeleteLink = ({ linkId }: DeleteLinkPropsType) => {
  const [showConfirmation, setShowConfirmation] = useState(false);

  const { user } = useUserStore();
  const { handleDeleteLink } = useLinksStore();

  async function handleDeleteUserLink(linkId: number) {
    const userId = user?.id;
    const deleteLinkRequest = await api_deleteUserLink({ userId, linkId });

    if (!deleteLinkRequest.success) return;

    handleDeleteLink(linkId);
    setShowConfirmation(false);
  }

  return (
    <div className="relative flex items-center justify-center ">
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
              handleDeleteUserLink(linkId);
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
