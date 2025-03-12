//components

//zustand

//context

//components
import { useUserStore } from "../../../store/useUserStore";
import ProfilePictureEditor from "../../ConfigScreens/ConfigurationUserScreen/ProfileEditor/ProfilePictureEditor";

const UserDataConfiguration = () => {
  const { user, handleFetchUserData } = useUserStore();

  if (!user.id) handleFetchUserData();

  return (
    <div className="w-10/12 flex flex-col items-center justify-center gap-4 relative z-40">
      <ProfilePictureEditor />
      <h1
        className="text-center text-3xl font-bold"
        style={{ color: user.textColor }}
      >
        {user?.name}{" "}
      </h1>
      {user.email && (
        <p className="text-center" style={{ color: user.textColor }}>
          {user.email}
        </p>
      )}
      {user.bio && (
        <p className="text-center" style={{ color: user.textColor }}>
          {user.bio}
        </p>
      )}
    </div>
  );
};

export default UserDataConfiguration;
