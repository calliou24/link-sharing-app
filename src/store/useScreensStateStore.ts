import { create } from "zustand";
import { ScreenStateEnum } from "../types/screens";

type UseScreensStateStoreType = {
  showScreenConfig: boolean;
  currentShownScreen: ScreenStateEnum | null;
  handleShowScreen: (screenToShow: ScreenStateEnum) => void;
  handleCloseScreen: () => void;
};

export const useScreensStateStore = create<UseScreensStateStoreType>((set) => ({
  showScreenConfig: false,
  currentShownScreen: null,
  handleShowScreen: (screenToShow: ScreenStateEnum) => {
    set({
      showScreenConfig: true,
      currentShownScreen: screenToShow,
    });
  },
  handleCloseScreen: () => {
    set({
      showScreenConfig: false,
      currentShownScreen: null,
    });
  },
}));
