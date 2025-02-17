import { useCallback, useContext, useEffect, useMemo } from "react";

//components
import SkeletonLoader from "../../SkeletonLoader/SkeletonLoader";

//zustand
import { useUserStore } from "../../../store/store";

//context
import { ScreenStateContext } from "../../../context/ScreensStateContext/ScreenStateContext";

//components
import ConfigurationUserScreen from "../../ConfigurationUserScreen/ConfigurationUserScreen";

//api
import useGetUserData from "./useGetUserData";

const UserDataConfiguration = () => {
  const { showConfigurationUserScreen } = useContext(ScreenStateContext);
  const user = useGetUserData();

  const profilePicture = useMemo(() => {
    return user.profilePicture;
  }, [user.profilePicture]);

  return (
    <div className="w-full flex flex-col items-center justify-center gap-4">
      {showConfigurationUserScreen && <ConfigurationUserScreen />}

      {profilePicture ? (
        <img
          src={profilePicture}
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
