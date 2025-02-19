import { useContext } from "react";

//components
import SkeletonLoader from "../../SkeletonLoader/SkeletonLoader";

//zustand

//context
import { ScreenStateContext } from "../../../context/ScreensStateContext/ScreenStateContext";

//components
import ConfigurationUserScreen from "../../ConfigurationUserScreen/ConfigurationUserScreen";
import { useUserStore } from "../../../store/useUserStore";

const UserDataConfiguration = () => {
  const { showConfigurationUserScreen } = useContext(ScreenStateContext);
  const { user, handleFetchUserData } = useUserStore();

  if (!user.id) handleFetchUserData();

  return (
    <div className="w-full flex flex-col items-center justify-center gap-4">
      {showConfigurationUserScreen && <ConfigurationUserScreen />}

      {user.profilePicture ? (
        <img
          src={user.profilePicture}
          alt="profile-picture"
          className="w-38 h-38 rounded-full object-cover"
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
