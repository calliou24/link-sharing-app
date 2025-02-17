import { useCallback, useContext, useEffect } from "react";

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

  return (
    <div className="w-full flex flex-col items-center justify-center gap-4">
      {showConfigurationUserScreen && <ConfigurationUserScreen />}

      <SkeletonLoader className="w-38 h-38 rounded-full " />
      <h1 className="text-center text-5xl font-bold">{user?.name} </h1>
      <p className="text-neutral-600">{user?.email}</p>
      <p className="text-neutral-600">{user.bio}</p>
    </div>
  );
};

export default UserDataConfiguration;
