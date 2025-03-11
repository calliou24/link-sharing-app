import { create } from "zustand";

//types
import { UserType } from "../types/user";
//api
import { api_getUser } from "../api/api_users";
import { api_getPublishedUser } from "../api/published-endpoints/api_published_user";

//cookies
import Cookies from "universal-cookie";

type UserStore = {
  user: UserType;
  loadingUser: boolean;
  alreadyLoadedUser: boolean;
  handleFetchUserData: () => void;
  handleFetchUserDataByUserName: (userName: string) => void;
  handleUpdateUser: (user: UserType) => void;
};

export const useUserStore = create<UserStore>((set, get) => ({
  user: {} as UserType,
  loadingUser: false,
  alreadyLoadedUser: false,
  handleFetchUserData: async () => {
    const { loadingUser, alreadyLoadedUser } = get();
    if (loadingUser || alreadyLoadedUser) return;

    set({ loadingUser: true });

    const cookies = new Cookies();
    const userId = cookies.get("userId");

    const getUserRequest = await api_getUser(userId);

    //TODO: HANDLE ERROR
    if ("success" in getUserRequest) {
      return;
    }
    set({
      user: getUserRequest,
      loadingUser: false,
      alreadyLoadedUser: true,
    });
  },

  handleFetchUserDataByUserName: async (userName: string) => {
    const { loadingUser, alreadyLoadedUser } = get();
    if (loadingUser || alreadyLoadedUser) return;

    set({ loadingUser: true });

    const getUserRequest = await api_getPublishedUser(userName);

    //TODO: HANDLE ERROR
    if ("success" in getUserRequest) {
      return set({
        alreadyLoadedUser: true,
        loadingUser: false,
      });
    }
    set({
      user: getUserRequest,
      loadingUser: false,
      alreadyLoadedUser: true,
    });
  },
  handleUpdateUser: (user: UserType) => set({ user }),
}));
