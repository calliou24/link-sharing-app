//components
import SkeletonLoader from "../../SkeletonLoader/SkeletonLoader";

//zustand
import { useUserStore } from "../../../store/store";
import { useCallback, useContext, useEffect } from "react";
import ConfigurationUserScreen from "../../ConfigurationUserScreen/ConfigurationUserScreen";
import { ScreenStateContext } from "../../../context/ScreensStateContext/ScreenStateContext";

const UserDataConfiguration = () => {
  const { user, handleUpdateUser } = useUserStore();

  const { showConfigurationUserScreen } = useContext(ScreenStateContext);

  const handleLoadUserData = useCallback(() => {
    handleUpdateUser({
      name: "Juanito",
      email: "juanito@mail.com",
      bio: "See all my links, and visit my profiles",
      profilePicture: "",
    });
  }, []);

  useEffect(() => {
    handleLoadUserData();
  }, []);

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
