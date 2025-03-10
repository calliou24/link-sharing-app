//components

import PFPPlaceholder from "../../assets/component-icons/PFPPlaceholder";
import { useUserStore } from "../../store/useUserStore";

//zustand

//context

//components

const UserData = () => {
  const { user, handleFetchUserData } = useUserStore();

  const currentUserProfilePicture = user.profilePicture;

  if (!user.id) handleFetchUserData();

  return (
    <div className="w-full flex flex-col items-center justify-center gap-4 relative z-100">
      <div className="relative w-32 h-32  flex items-center justify-center rounded-full shadow">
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
      </div>
      <h1
        className="text-center text-3xl font-bold"
        style={{ color: user.textColor }}
      >
        {user?.name}{" "}
      </h1>
      {user.email && <p style={{ color: user.textColor }}>{user.email}</p>}
      {user.bio && <p style={{ color: user.textColor }}>{user.bio}</p>}
    </div>
  );
};

export default UserData;
