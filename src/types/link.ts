export enum LinkEnum {
  INSTAGRAM = "INSTAGRAM",
  YOUTUBE = "YOUTUBE",
  LINKEDIN = "LINKEDIN",
  X = "X",
  ONLYFANS = "ONLYFANS",
  PATREON = "PATREON",
  KOFI = "KOFI",
  FANSLY = "FANSLY",
  KICK = "KICK",
  GITHUB = "GITHUB",
  DRIBBBLE = "DRIBBBLE",
  FACEBOOK = "FACEBOOK",
  TIKTOK = "TIKTOK",
  SNAPCHAT = "SNAPCHAT",
  DISCORD = "DISCORD",
  TELEGRAM = "TELEGRAM",
  WHATSAPP = "WHATSAPP",
  PINTEREST = "PINTEREST",
  TWITCH = "TWITCH",
  // MEDIUM = 'MEDIUM',
  SPOTIFY = "SPOTIFY",
  APPLE_MUSIC = "APPLE_MUSIC",
  SOUNDCLOUD = "SOUNDCLOUD",
  OTHER = "OTHER",
}

export type LinkType = {
  id: number;
  title: string;
  // description: string,
  url: string;
  type: LinkEnum;
  backgroundColor: string;
};

export const linksIdentifiedWithTag: { [key: string]: LinkEnum[] } = {
  social: [
    LinkEnum.INSTAGRAM,
    LinkEnum.X,
    // LinkType.FACEBOOK,
    LinkEnum.TIKTOK,
    LinkEnum.SNAPCHAT,
    LinkEnum.PINTEREST,
    LinkEnum.DISCORD,
    LinkEnum.TELEGRAM,
    LinkEnum.WHATSAPP,
    LinkEnum.PATREON,
    LinkEnum.KOFI,
    LinkEnum.FANSLY,
    LinkEnum.ONLYFANS,
  ],
  streaming: [
    LinkEnum.TWITCH,
    LinkEnum.SPOTIFY,
    LinkEnum.SOUNDCLOUD,
    LinkEnum.YOUTUBE,
    LinkEnum.APPLE_MUSIC,
    LinkEnum.KICK,
  ],

  work: [
    LinkEnum.GITHUB,
    // LinkType.REDDIT,
    LinkEnum.LINKEDIN,
  ],
};

export const customizableLinksHardData: LinkType[] = [
  {
    id: 1,
    title: "Instagram",
    url: "https://www.instagram.com/",
    type: LinkEnum.INSTAGRAM,
    backgroundColor: "rgba(255, 255, 255, 1)",
  },
  {
    id: 2,
    title: "Youtube",
    url: "https://www.youtube.com/",
    type: LinkEnum.YOUTUBE,
    backgroundColor: "rgba(255, 255, 255, 1)",
  },
  {
    id: 3,
    title: "LinkedIn",
    url: "https://www.linkedin.com/",
    type: LinkEnum.LINKEDIN,
    backgroundColor: "rgba(255, 255, 255, 1)",
  },
];
