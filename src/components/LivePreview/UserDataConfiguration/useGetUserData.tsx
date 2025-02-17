import { useCallback, useEffect } from "react";
import { api_getUser } from "../../../api/api_users";
import { useUserStore } from "../../../store/store";

const useGetUserData = () => {
  const { user, handleUpdateUser } = useUserStore();

  const handleLoadUserData = useCallback(async () => {
    const getUserRequest = await api_getUser(1);

    handleUpdateUser(getUserRequest);
  }, []);

  useEffect(() => {
    handleLoadUserData();
  }, []);

  return user;
};

export default useGetUserData;
