import { useCallback, useMemo } from "react";

//motion
import { motion } from "framer-motion";

//icons
import PencilIcon from "../../../assets/component-icons/PencilIcon";

//zustand
import { useUserStore } from "../../../store/store";
import { blobToBase64 } from "../../../utils/file";
import { api_updateUser } from "../../../api/api_users";

const ProfilePictureEditor = () => {
  const { user, handleUpdateUser } = useUserStore();

  const currentUserProfilePicture = useMemo(() => {
    return user.profilePicture;
  }, [user.profilePicture]);

  const handleUploadImage = useCallback(
    async (event: React.ChangeEvent<HTMLInputElement>) => {
      debugger;
      const file = event.target.files?.[0];

      if (!(file instanceof Blob)) return;

      const b64File = await blobToBase64(file);

      const updatePFPRequest = await api_updateUser({
        id: user.id,
        profilePicture: b64File,
      });

      if ("success" in updatePFPRequest) return;

      handleUpdateUser({
        ...user,
        profilePicture: b64File,
      });
    },
    []
  );

  return (
    <div className="relative w-42 h-42 rounded-full flex items-center justify-center bg-neutral-100">
      <img
        src={currentUserProfilePicture}
        alt="profile-picture"
        className="w-full h-full rounded-full object-cover"
      />
      <motion.div
        initial={{ opacity: 0 }}
        transition={{ duration: 0.1 }}
        whileHover={{ opacity: 1 }}
        className="absolute top-0 left-0 w-full h-full text-center flex items-center justify-center backdrop-blur-sm rounded-full cursor-pointer bg-neutral-100/10"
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
