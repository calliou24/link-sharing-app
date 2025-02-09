import AppleMusicIconSvg from "../../social-media-svgs/apple-music-icon.svg";

const AppleMusicIcon = (JSXElementProps: JSX.IntrinsicElements["img"]) => {
  return <img {...JSXElementProps} src={AppleMusicIconSvg} alt="Apple Music" />;
};

export default AppleMusicIcon;
