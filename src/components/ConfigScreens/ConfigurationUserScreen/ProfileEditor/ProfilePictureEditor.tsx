import { useMemo } from "react";

//motion
import { motion } from "framer-motion";

//icons
import PencilIcon from "../../../../assets/component-icons/PencilIcon";

//zustand
import { useUserStore } from "../../../../store/useUserStore";

//utils
import { blobToBase64 } from "../../../../utils/file";

//api
import { api_updateUserProfilePicture } from "../../../../api/api_users";
import PFPPlaceholder from "../../../../assets/component-icons/PFPPlaceholder";

const ProfilePictureEditor = () => {
  const { user, handleUpdateUser } = useUserStore();

  const currentUserProfilePicture = useMemo(() => {
    return user.profilePicture;
  }, [user.profilePicture]);

  const handleUploadImage = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!(file instanceof Blob)) return;

    const b64File = await blobToBase64(file);

    const updatePFPRequest = await api_updateUserProfilePicture({
      id: user.id,
      profilePicture: b64File,
    });

    if ("success" in updatePFPRequest) return;

    handleUpdateUser({
      ...user,
      profilePicture: b64File,
    });
  };

  return (
    <div className="relative w-45 h-45 flex items-center justify-center">
      {currentUserProfilePicture ? (
        <img
          src={currentUserProfilePicture}
          alt="profile-picture"
          className="w-full h-full rounded-full object-cover text-center flex items-center justify-center"
        />
      ) : (
        <div className="w-full h-full rounded-full object-cover text-center flex items-center justify-center overflow-hidden bg-neutral-50">
          <PFPPlaceholder className="mt-6 w-full h-full text-neutral-300" />
        </div>
      )}
      <motion.div
        initial={{ opacity: 0 }}
        transition={{ duration: 0.1 }}
        whileHover={{ opacity: 1 }}
        className="absolute top-0 left-0 w-full h-full text-center flex items-center justify-center backdrop-blur-sm rounded-full cursor-pointer bg-neutral-500/10"
      >
        <PencilIcon className="w-10 h-10 text-white" />
        <input
          type="file"
          onChange={handleUploadImage}
          className="opacity-0 absolute w-full h-full z-10 cursor-pointer"
        />
      </motion.div>
    </div>
  );
};

export default ProfilePictureEditor;
