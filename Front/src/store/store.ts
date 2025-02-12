import { create } from "zustand";
import { UserType } from "../types/user";

type UserStore = {
  user: UserType;
  handleUpdateUser: (user: UserType) => void;
};

export const useUserStore = create<UserStore>((set) => ({
  user: {} as UserType,
  handleUpdateUser: (user: UserType) => set({ user }),
}));
