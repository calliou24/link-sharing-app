//Types
import { LinkEnum } from "../../types/link";

//Icons
import InstagramIcon from "../../assets/component-icons/AppsIcons.tsx/InstagramIcon";
import YoutubeIcon from "../../assets/component-icons/AppsIcons.tsx/YoutubeIcon";
import LinkedinIcon from "../../assets/component-icons/AppsIcons.tsx/LinkedinIcon";
import XSVG from "../../assets/component-icons/AppsIcons.tsx/XIcon";
import OnlyFansIcon from "../../assets/component-icons/AppsIcons.tsx/OnlyFansIcon";
import GithubIcon from "../../assets/component-icons/AppsIcons.tsx/GithubIcon";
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
import FacebookIcon from "../../assets/component-icons/AppsIcons.tsx/FacebookIcon";
import AppleMusicIcon from "../../assets/component-icons/AppsIcons.tsx/AppleMusicIcon";

type RenderIconByTypePropsType = {
  type: LinkEnum;
  className: string;
  customIcon?: string | null;
};

const RenderIconByType = ({
  type,
  className = "",
  customIcon,
}: RenderIconByTypePropsType) => {
  switch (type) {
    case LinkEnum.INSTAGRAM:
      return <InstagramIcon className={className} />;
    case LinkEnum.YOUTUBE:
      return <YoutubeIcon className={className} />;
    case LinkEnum.LINKEDIN:
      return <LinkedinIcon className={className} />;
    case LinkEnum.X:
      return <XSVG className={className} />;
    case LinkEnum.ONLYFANS:
      return <OnlyFansIcon className={className} />;
    case LinkEnum.GITHUB:
      return <GithubIcon className={className} />;
    case LinkEnum.FACEBOOK:
      return <FacebookIcon className={className} />;
    case LinkEnum.TIKTOK:
      return <TiktokIcon className={className} />;
    case LinkEnum.SNAPCHAT:
      return <SnapchatIcon className={className} />;
    // case LinkType.REDDIT:
    //   return <RedditSVG />;
    case LinkEnum.DISCORD:
      return <DiscordIcon className={className} />;
    case LinkEnum.TELEGRAM:
      return <TelegramIcon className={className} />;
    case LinkEnum.WHATSAPP:
      return <WhatsappIcon className={className} />;
    case LinkEnum.PINTEREST:
      return <PinterestIcon className={className} />;
    case LinkEnum.TWITCH:
      return <TwitchIcon className={className} />;
    case LinkEnum.SPOTIFY:
      return <SpotifyIcon className={className} />;
    case LinkEnum.SOUNDCLOUD:
      return <SoundcloudIcon className={className} />;
    case LinkEnum.PATREON:
      return <PatreonIcon className={className} />;
    case LinkEnum.KOFI:
      return <KofiIcon className={className} />;
    case LinkEnum.FANSLY:
      return <FanslyIcon className={className} />;
    case LinkEnum.KICK:
      return <KickIcon className={className} />;
    case LinkEnum.DRIBBBLE:
      return <DribbleIcon className={className} />;
    case LinkEnum.APPLE_MUSIC:
      return <AppleMusicIcon className={className} />;
    case LinkEnum.OTHER:
      return <img className={className} src={customIcon ?? ""} />;
    default:
      return <></>;
  }
};

export default RenderIconByType;
