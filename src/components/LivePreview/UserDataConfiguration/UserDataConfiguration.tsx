//components
import SkeletonLoader from "../../SkeletonLoader/SkeletonLoader";

//zustand

//context

//components
import { useUserStore } from "../../../store/useUserStore";

const UserDataConfiguration = () => {
  const { user, handleFetchUserData } = useUserStore();

  if (!user.id) handleFetchUserData();

  return (
    <div className="w-full flex flex-col items-center justify-center gap-4 relative z-100">
      {user.profilePicture ? (
        <img
          src={user.profilePicture}
          alt="profile-picture"
          className="w-45 rounded-full aspect-square rounded object-cover"
        />
      ) : (
        <SkeletonLoader className="w-38 h-38 rounded-full " />
      )}
      <h1 className="text-center text-5xl font-bold">{user?.name} </h1>
      <p className="text-neutral-600">{user?.email}</p>
      <p className="text-neutral-600">{user.bio}</p>
    </div>
  );
};

export default UserDataConfiguration;
