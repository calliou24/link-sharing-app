import { create } from "zustand";

//types
import { UserType } from "../types/user";
//api
import { api_getUser } from "../api/api_users";

//cookies
import Cookies from "universal-cookie";

type UserStore = {
  user: UserType;
  handleFetchUserData: () => void;
  handleUpdateUser: (user: UserType) => void;
};

export const useUserStore = create<UserStore>((set) => ({
  user: {} as UserType,
  handleFetchUserData: async () => {
    const cookies = new Cookies();
    const userId = cookies.get("userId");

    const getUserRequest = await api_getUser(userId);

    //TODO: HANDLE ERROR
    if ("success" in getUserRequest) {
      return;
    }

    set({ user: getUserRequest });
  },
  handleUpdateUser: (user: UserType) => set({ user }),
}));
