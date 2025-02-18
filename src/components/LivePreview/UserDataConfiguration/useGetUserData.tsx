import { useCallback, useEffect } from "react";

//apio
import { api_getUser } from "../../../api/api_users";

//zustand

//cookies
import Cookies from "universal-cookie";
import { api_logout } from "../../../api/api_logout";
import { useUserStore } from "../../../store/useUserStore";

const useGetUserData = () => {
  const { user, handleUpdateUser } = useUserStore();

  const handleLoadUserData = useCallback(async () => {
    const cookies = new Cookies();
    const userId = cookies.get("userId");

    //TOOD: HANDLE LOGOUT
    if (!userId) {
      await api_logout();
      return;
    }

    const getUserRequest = await api_getUser(userId);

    //TODO: HANDLE ERROR
    if ("success" in getUserRequest) {
      return;
    }

    handleUpdateUser(getUserRequest);
  }, []);

  useEffect(() => {
    handleLoadUserData();
  }, []);

  return user;
};

export default useGetUserData;
