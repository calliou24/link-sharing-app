import FacebookIconSvg from "../../social-media-svgs/facebook-icon.png";

const FacebookIcon = (JSXElementProps: JSX.IntrinsicElements["img"]) => {
  return <img src={FacebookIconSvg} alt="Facebook" {...JSXElementProps} />;
};

export default FacebookIcon;
