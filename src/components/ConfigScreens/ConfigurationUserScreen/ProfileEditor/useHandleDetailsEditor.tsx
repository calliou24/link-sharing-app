import React, { useCallback, useContext, useState } from "react";

//types
import { UserType } from "../../../../types/user";

//api
import { api_updateUser } from "../../../../api/api_users";

//zustand
import { useUserStore } from "../../../../store/useUserStore";

//context
import { ScreenStateContext } from "../../../../context/ScreensStateContext/ScreenStateContext";

const useHandleDetailsEditor = () => {
  const { handleUpdateUser, user } = useUserStore();
  const { handleCloseConfigurationUserScreen } = useContext(ScreenStateContext);

  const [updatedUserData, setUpdatedUserData] = useState<UserType>(user);

  const handleChangeUserData = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;

      setUpdatedUserData({
        ...updatedUserData,
        [name]: value,
      });
    },
    [updatedUserData]
  );

  const handleUpdateUserUpdatedData = useCallback(async () => {
    const updateUserDataRequest = await api_updateUser({
      id: user.id,
      name: updatedUserData.name,
      email: updatedUserData.email,
      bio: updatedUserData.bio,
    });

    if ("success" in updateUserDataRequest) return;

    handleUpdateUser(updateUserDataRequest);
    handleCloseConfigurationUserScreen();
  }, [updatedUserData]);

  return {
    updatedUserData,
    handleChangeUserData,
    handleUpdateUserUpdatedData,
  };
};

export default useHandleDetailsEditor;
