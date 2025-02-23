//Types
import { LinkEnum } from "../../types/link";

//Icons
import InstagramIcon from "../../assets/component-icons/AppsIcons.tsx/InstagramIcon";
import YoutubeIcon from "../../assets/component-icons/AppsIcons.tsx/YoutubeIcon";
import LinkedinIcon from "../../assets/component-icons/AppsIcons.tsx/LinkedinIcon";
import XSVG from "../../assets/component-icons/AppsIcons.tsx/XIcon";
import OnlyFansIcon from "../../assets/component-icons/AppsIcons.tsx/OnlyFansIcon";
import GithubIcon from "../../assets/component-icons/AppsIcons.tsx/GithubIcon";
// import FacebookIcon from "../../assets/component-icons/AppsIcons.tsx/FacebookIcon";
import TiktokIcon from "../../assets/component-icons/AppsIcons.tsx/TiktokIcon";
import SnapchatIcon from "../../assets/component-icons/AppsIcons.tsx/SnapchatIcon";
import DiscordIcon from "../../assets/component-icons/AppsIcons.tsx/DiscordIcon";
import TelegramIcon from "../../assets/component-icons/AppsIcons.tsx/TelegramIcon";
import WhatsappIcon from "../../assets/component-icons/AppsIcons.tsx/WhatsappIcon";
import PinterestIcon from "../../assets/component-icons/AppsIcons.tsx/PinterestIcon";
import TwitchIcon from "../../assets/component-icons/AppsIcons.tsx/TwitchIcon";
import SpotifyIcon from "../../assets/component-icons/AppsIcons.tsx/SpotifyIcon";
import SoundcloudIcon from "../../assets/component-icons/AppsIcons.tsx/SoundcloudIcon";
import PatreonIcon from "../../assets/component-icons/AppsIcons.tsx/PatreonIcon";
import KofiIcon from "../../assets/component-icons/AppsIcons.tsx/KofiIcon";
import FanslyIcon from "../../assets/component-icons/AppsIcons.tsx/FanslyIcon";
import KickIcon from "../../assets/component-icons/AppsIcons.tsx/KickIcon";
import DribbleIcon from "../../assets/component-icons/AppsIcons.tsx/DribbleIcon";
// import AppleMusicIcon from "../../assets/component-icons/AppsIcons.tsx/AppleMusicIcon";

type RenderIconByTypePropsType = {
  type: LinkEnum;
  JSXElementProps?: JSX.IntrinsicElements["svg"];
  customIcon?: string | null;
};

const RenderIconByType = ({
  type,
  JSXElementProps,
  customIcon,
}: RenderIconByTypePropsType) => {
  switch (type) {
    case LinkEnum.INSTAGRAM:
      return <InstagramIcon {...JSXElementProps} />;
    case LinkEnum.YOUTUBE:
      return <YoutubeIcon {...JSXElementProps} />;
    case LinkEnum.LINKEDIN:
      return <LinkedinIcon {...JSXElementProps} />;
    case LinkEnum.X:
      return <XSVG {...JSXElementProps} />;
    case LinkEnum.ONLYFANS:
      return <OnlyFansIcon {...JSXElementProps} />;
    case LinkEnum.GITHUB:
      return <GithubIcon {...JSXElementProps} />;
    // case LinkEnum.FACEBOOK:
    //   return <FacebookIcon {...JSXElementProps} />;
    case LinkEnum.TIKTOK:
      return <TiktokIcon {...JSXElementProps} />;
    case LinkEnum.SNAPCHAT:
      return <SnapchatIcon {...JSXElementProps} />;
    // case LinkType.REDDIT:
    //   return <RedditSVG />;
    case LinkEnum.DISCORD:
      return <DiscordIcon {...JSXElementProps} />;
    case LinkEnum.TELEGRAM:
      return <TelegramIcon {...JSXElementProps} />;
    case LinkEnum.WHATSAPP:
      return <WhatsappIcon {...JSXElementProps} />;
    case LinkEnum.PINTEREST:
      return <PinterestIcon {...JSXElementProps} />;
    case LinkEnum.TWITCH:
      return <TwitchIcon {...JSXElementProps} />;
    case LinkEnum.SPOTIFY:
      return <SpotifyIcon {...JSXElementProps} />;
    case LinkEnum.SOUNDCLOUD:
      return <SoundcloudIcon {...JSXElementProps} />;
    case LinkEnum.PATREON:
      return <PatreonIcon {...JSXElementProps} />;
    case LinkEnum.KOFI:
      return <KofiIcon {...JSXElementProps} />;
    case LinkEnum.FANSLY:
      return <FanslyIcon {...JSXElementProps} />;
    case LinkEnum.KICK:
      return <KickIcon {...JSXElementProps} />;
    case LinkEnum.DRIBBBLE:
      return <DribbleIcon {...JSXElementProps} />;
    // case LinkEnum.APPLE_MUSIC:
    //   return <AppleMusicIcon {...JSXElementProps} />;
    case LinkEnum.OTHER:
      return <img className="w-6 h-6" src={customIcon ?? ""} />;
    default:
      return <></>;
  }
};

export default RenderIconByType;
