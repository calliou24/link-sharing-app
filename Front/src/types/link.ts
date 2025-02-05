export enum LinkType {
  INSTAGRAM = "INSTAGRAM",
  YOUTUBE = "YOUTUBE",
  LINKEDIN = "LINKEDIN",
  X = "X",
  ONLYFANS = "ONLYFANS",
  GITHUB = "GITHUB",
  FACEBOOK = "FACEBOOK",
  TIKTOK = "TIKTOK",
  SNAPCHAT = "SNAPCHAT",
  REDDIT = "REDDIT",
  DISCORD = "DISCORD",
  TELEGRAM = "TELEGRAM",
  WHATSAPP = "WHATSAPP",
  PINTEREST = "PINTEREST",
  TWITCH = "TWITCH",
  // MEDIUM = 'MEDIUM',
  SPOTIFY = "SPOTIFY",
  SOUNDCLOUD = "SOUNDCLOUD",
  OTHER = "OTHER",
}

export type Link = {
  id: number;
  title: string;
  // description: string,
  url: string;
  type: LinkType;
};

export const linkTiyleByType: { [key: string]: string } = {
  [LinkType.INSTAGRAM]: "Instagram",
  [LinkType.YOUTUBE]: "Youtube",
  [LinkType.LINKEDIN]: "LinkedIn",
  [LinkType.X]: "X",
  [LinkType.ONLYFANS]: "OnlyFans",
  [LinkType.GITHUB]: "Github",
  [LinkType.FACEBOOK]: "Facebook",
  [LinkType.TIKTOK]: "TikTok",
  [LinkType.SNAPCHAT]: "Snapchat",
  [LinkType.REDDIT]: "Reddit",
  [LinkType.DISCORD]: "Discord",
  [LinkType.TELEGRAM]: "Telegram",
  [LinkType.WHATSAPP]: "Whatsapp",
  [LinkType.PINTEREST]: "Pinterest",
  [LinkType.TWITCH]: "Twitch",
  [LinkType.SPOTIFY]: "Spotify",
  [LinkType.SOUNDCLOUD]: "Soundcloud",
};

export const customizableLinksHardData: Link[] = [
  {
    id: 1,
    title: "Instagram",
    url: "https://www.instagram.com/",
    type: LinkType.INSTAGRAM,
  },
  {
    id: 2,
    title: "Youtube",
    url: "https://www.youtube.com/",
    type: LinkType.YOUTUBE,
  },
  {
    id: 3,
    title: "LinkedIn",
    url: "https://www.linkedin.com/",
    type: LinkType.LINKEDIN,
  },
];
