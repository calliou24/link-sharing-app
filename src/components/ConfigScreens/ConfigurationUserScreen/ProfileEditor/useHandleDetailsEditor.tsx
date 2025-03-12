import React, { useCallback, useState } from "react";

//types
import { UserType } from "../../../../types/user";

//api
import { api_updateUser } from "../../../../api/api_users";

//zustand
import { useUserStore } from "../../../../store/useUserStore";
import { useScreensStateStore } from "../../../../store/useScreensStateStore";

//context

const useHandleDetailsEditor = () => {
  const [loading, setLoading] = useState(false);

  const { handleUpdateUser, user } = useUserStore();
  const { handleCloseScreen } = useScreensStateStore();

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
    if (loading) return;

    setLoading(true);
    const updateUserDataRequest = await api_updateUser({
      id: user.id,
      name: updatedUserData.name,
      email: updatedUserData.email,
      bio: updatedUserData.bio,
    });

    if ("success" in updateUserDataRequest) return setLoading(false);

    handleUpdateUser(updateUserDataRequest);
    handleCloseScreen();

    setLoading(false);
  }, [updatedUserData]);

  return {
    loading,
    updatedUserData,
    handleChangeUserData,
    handleUpdateUserUpdatedData,
  };
};

export default useHandleDetailsEditor;
