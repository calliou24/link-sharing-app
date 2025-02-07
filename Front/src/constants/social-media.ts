import { Link, LinkType } from "../types/link";

//ICONS SVGS
import InstagramSVG from "../assets/social-media-svgs/instagram-white-icon.svg";
import YoutubeSVG from "../assets/social-media-svgs/youtube-white-icon.svg";
import LinkedinSVG from "../assets/social-media-svgs/linkedin-white-icon.svg";
import XSVG from "../assets/social-media-svgs/x-white-icon.svg";
import OnlyFansSVG from "../assets/social-media-svgs/onlyfans-white-icon.svg";
import GithubSVG from "../assets/social-media-svgs/github-white-icon.svg";
import FacebookSVG from "../assets/social-media-svgs/facebook-white-icon.svg";
import TiktokSVG from "../assets/social-media-svgs/tiktok-white-icon.svg";
// import SnapchatSVG from "../assets/social-media-svgs/snapchat-white-icon.svg";
import RedditSVG from "../assets/social-media-svgs/reddit-white-icon.svg";
import DiscordSVG from "../assets/social-media-svgs/discord-white-icon.svg";
import TelegramSVG from "../assets/social-media-svgs/telegram-white-icon.svg";
import WhatsappSVG from "../assets/social-media-svgs/whatsapp-white-icon.svg";
import PinterestSVG from "../assets/social-media-svgs/pinterest-white-icon.svg";
import TwitchSVG from "../assets/social-media-svgs/twitch-white-icon.svg";
import SpotifySVG from "../assets/social-media-svgs/spotify-white-icon.svg";
import SoundcloudSVG from "../assets/social-media-svgs/soundcloud-white-icon.svg";

export const socialMediaIcons: { [key: string]: string } = {
  [LinkType.INSTAGRAM]: InstagramSVG,
  [LinkType.YOUTUBE]: YoutubeSVG,
  [LinkType.LINKEDIN]: LinkedinSVG,
  [LinkType.X]: XSVG,
  [LinkType.ONLYFANS]: OnlyFansSVG,
  [LinkType.GITHUB]: GithubSVG,
  [LinkType.FACEBOOK]: FacebookSVG,
  [LinkType.TIKTOK]: TiktokSVG,
  // [LinkType.SNAPCHAT]: SnapchatSVG,
  [LinkType.REDDIT]: RedditSVG,
  [LinkType.DISCORD]: DiscordSVG,
  [LinkType.TELEGRAM]: TelegramSVG,
  [LinkType.WHATSAPP]: WhatsappSVG,
  [LinkType.PINTEREST]: PinterestSVG,
  [LinkType.TWITCH]: TwitchSVG,
  [LinkType.SPOTIFY]: SpotifySVG,
  [LinkType.SOUNDCLOUD]: SoundcloudSVG,
  [LinkType.OTHER]: "#000000", // Default color for other types
};

export const socialMediaColors = {
  [LinkType.INSTAGRAM]: "linear-gradient(to top left, #E1306C, #FF4500)",
  [LinkType.YOUTUBE]: "#FF0000",
  [LinkType.LINKEDIN]: "#0077B5",
  [LinkType.X]: "#000000",
  [LinkType.ONLYFANS]: "#00AFF0",
  [LinkType.GITHUB]: "#181717",
  [LinkType.FACEBOOK]: "#1877F2",
  [LinkType.TIKTOK]: "#000000",
  [LinkType.SNAPCHAT]: "#FFFC00",
  [LinkType.REDDIT]: "#FF4500",
  [LinkType.DISCORD]: "#5865F2",
  [LinkType.TELEGRAM]: "#0088CC",
  [LinkType.WHATSAPP]: "#25D366",
  [LinkType.PINTEREST]: "#E60023",
  [LinkType.TWITCH]: "#9146FF",
  // [LinkType.MEDIUM]: '#000000',
  [LinkType.SPOTIFY]: "#1DB954",
  [LinkType.SOUNDCLOUD]: "#FF3300",
  [LinkType.OTHER]: "#000000", // Default color for other types
};
