import { useCallback, useEffect } from "react";

//apio
import { api_getUser } from "../../../api/api_users";

//zustand
import { useUserStore } from "../../../store/store";

//cookies
import Cookies from "universal-cookie";

const useGetUserData = () => {
  const { user, handleUpdateUser } = useUserStore();

  const handleLoadUserData = useCallback(async () => {
    const cookies = new Cookies();
    const userId = cookies.get("userId");

    //TOOD: HANDLE LOGOUT
    if (!userId) return;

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
