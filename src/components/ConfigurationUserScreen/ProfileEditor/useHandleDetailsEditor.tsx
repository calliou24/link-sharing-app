import React, { useCallback, useContext, useEffect, useState } from "react";
import { UserType } from "../../../types/user";
import { api_updateUser } from "../../../api/api_users";
import { useUserStore } from "../../../store/useUserStore";
import { ScreenStateContext } from "../../../context/ScreensStateContext/ScreenStateContext";

const useHandleDetailsEditor = () => {
  const { handleUpdateUser, user } = useUserStore();
  const { handleCloseConfigurationUserScreen } = useContext(ScreenStateContext);

  const [updatedUserData, setUpdatedUserData] = useState<UserType>(
    {} as UserType
  );

  const handleChangeUserData = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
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

  useEffect(() => {
    if (!updatedUserData.name && user.name) setUpdatedUserData(user);
  }, [user]);

  return {
    updatedUserData,
    handleChangeUserData,
    handleUpdateUserUpdatedData,
  };
};

export default useHandleDetailsEditor;
