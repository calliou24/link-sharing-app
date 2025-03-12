import { create } from "zustand";
import { LinkStyle } from "../types/linkStyle";
import Cookies from "universal-cookie";
import { api_getUserLinkStyle } from "../api/api_link_style";
import { api_getPublishedUserLinkStyle } from "../api/published-endpoints/api_published_link_style";

type UserLinkStyleStoreType = {
  linkStyle: LinkStyle;
  loadingLinkStyle: boolean;
  alreadyLoadedLinkStyle: boolean;
  handleFetchUserLinkStyle: () => void;
  handleFetchUserLinkStylePublished: (userId: number) => void;
  handleUpdateLinkStyle: (linkStyle: LinkStyle) => void;
};

export const userLinkStyleStore = create<UserLinkStyleStoreType>(
  (set, get) => ({
    linkStyle: {} as LinkStyle,
    loadingLinkStyle: false,
    alreadyLoadedLinkStyle: false,
    handleFetchUserLinkStyle: async () => {
      const { loadingLinkStyle, alreadyLoadedLinkStyle } = get();
      if (loadingLinkStyle || alreadyLoadedLinkStyle) return;

      set({ loadingLinkStyle: true });

      const cookies = new Cookies();
      const userId = cookies.get("userId");
      const getLinksStyleRequest = await api_getUserLinkStyle(userId);

      set({
        linkStyle: getLinksStyleRequest,
        loadingLinkStyle: false,
        alreadyLoadedLinkStyle: true,
      });
    },
    handleFetchUserLinkStylePublished: async (userId: number) => {
      const { loadingLinkStyle, alreadyLoadedLinkStyle } = get();
      if (loadingLinkStyle || alreadyLoadedLinkStyle) return;

      set({ loadingLinkStyle: true });

      const getLinksStyleRequest = await api_getPublishedUserLinkStyle(userId);

      set({
        linkStyle: getLinksStyleRequest,
        loadingLinkStyle: false,
        alreadyLoadedLinkStyle: true,
      });
    },
    handleUpdateLinkStyle(linkStyle: LinkStyle) {
      set({ linkStyle });
    },
  })
);
