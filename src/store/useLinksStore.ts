import { create } from "zustand";

//types
import { LinkType } from "../types/link";

//api
import Cookies from "universal-cookie";

//api
import { api_getUserLinks } from "../api/api_links";
import { api_getPublishedUserLinks } from "../api/published-endpoints/api_published_links";

type LinkStore = {
  configurationLinks: LinkType[];
  linkToEdit: LinkType | undefined;
  loadingUserLinks: boolean;
  alreadyLoadeUserLinks: boolean;
  publishedLinks: boolean;
  handleFetchUserLinks: () => void;
  handleFetchUserLinksPublished: (userId: number) => void;
  handleSetEditLink: (link: LinkType | undefined) => void;
  handleUpdateConfigurationLinks: (links: LinkType[]) => void;
  handleAddLink: (link: LinkType) => void;
  handleDeleteLink: (linkId: number) => void;
  handleUpdateAllLinkData: (link: LinkType) => void;
};

export const useLinksStore = create<LinkStore>((set, get) => ({
  configurationLinks: [],
  linkToEdit: undefined,
  loadingUserLinks: false,
  alreadyLoadeUserLinks: false,
  publishedLinks: false,
  handleFetchUserLinks: async () => {
    const { loadingUserLinks, alreadyLoadeUserLinks } = get();
    if (loadingUserLinks || alreadyLoadeUserLinks) return;

    set({ loadingUserLinks: true });

    const cookies = new Cookies();
    const userId = cookies.get("userId");
    const getUserLinksRequest = await api_getUserLinks(userId);

    if ("success" in getUserLinksRequest) return;

    const orderedLinkLinks = getUserLinksRequest.sort(
      (a, b) => a.number - b.number
    );

    set({
      configurationLinks: orderedLinkLinks,
      loadingUserLinks: false,
      alreadyLoadeUserLinks: true,
    });
  },
  handleFetchUserLinksPublished: async (userId: number) => {
    const { loadingUserLinks, alreadyLoadeUserLinks } = get();
    if (loadingUserLinks || alreadyLoadeUserLinks) return;

    set({ loadingUserLinks: true });

    const getUserLinksRequest = await api_getPublishedUserLinks(userId);

    if ("success" in getUserLinksRequest) return;

    const orderedLinkLinks = getUserLinksRequest.sort(
      (a, b) => a.number - b.number
    );

    set({
      configurationLinks: orderedLinkLinks,
      loadingUserLinks: false,
      alreadyLoadeUserLinks: true,
      publishedLinks: true,
    });
  },
  handleSetEditLink: (link: LinkType | undefined) => set({ linkToEdit: link }),
  handleUpdateConfigurationLinks: (configurationLinks: LinkType[]) =>
    set({ configurationLinks }),
  handleAddLink: (link: LinkType) =>
    set((state) => ({
      configurationLinks: [link, ...state.configurationLinks],
    })),
  handleDeleteLink: (linkId: number) =>
    set((state) => ({
      configurationLinks: state.configurationLinks.filter(
        (link: LinkType) => link?.id !== linkId
      ),
    })),
  handleUpdateAllLinkData: (link: LinkType) =>
    set((state) => ({
      configurationLinks: state.configurationLinks.map((configLink) =>
        configLink?.id === link?.id ? link : configLink
      ),
    })),
}));
