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
  NONE = "NONE",
}

export type LinkType = {
  id: number;
  title: string;
  // description: string,
  number: number;
  url: string;
  type: LinkEnum;
  backgroundColor: string;
  textColor: string;
  borderColor: string;
  customIcon: string | null;
};

export const linksIdentifiedWithTag: { [key: string]: LinkEnum[] } = {
  custom: [LinkEnum.OTHER],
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
