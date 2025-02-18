import { create } from "zustand";
import { customizableLinksHardData, LinkType } from "../types/link";

type LinkStore = {
  configurationLinks: LinkType[];
  linkToEdit: LinkType | undefined;
  handleSetEditLink: (link: LinkType | undefined) => void;
  handleUpdateConfigurationLinks: (links: LinkType[]) => void;
  handleAddLink: (link: LinkType) => void;
  handleDeleteLink: (linkId: number) => void;
  handleUpdateAllLinkData: (link: LinkType) => void;
};

export const useLinksStore = create<LinkStore>((set) => ({
  configurationLinks: customizableLinksHardData,
  linkToEdit: undefined,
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
