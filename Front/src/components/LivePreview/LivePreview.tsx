import { Link, linkTiyleByType, LinkType } from "../../types/link";

//constants
import {
  socialMediaIcons,
  socialMediaColors,
} from "../../constants/social-media";

//icons
import RightArrowSvg from "../../assets/generic/right-arrow.svg";
import { useId, useMemo } from "react";
import SkeletonLoader from "../SkeletonLoader/SkeletonLoader";

type LivePreviewProps = {
  links: Link[];
};

const PreviewedLink = ({ link }: { link: Link }) => {
  const keyGenerated = useId();

  const socialMediaTitle = useMemo(() => {
    if (link?.title === "" || link?.title === undefined)
      return linkTiyleByType[link?.type];

    return link?.title;
  }, [link?.title, link?.type]);

  return (
    <div
      key={keyGenerated}
      style={{ background: socialMediaColors?.[link?.type] }}
      className="rounded-md h-10 w-80 text-white  font-semibold gap-2"
    >
      <a
        className="h-full w-full flex items-center justify-between px-4"
        href={link?.url}
        target="_blank"
        rel="noreferrer noopener"
      >
        <span className="flex items-center gap-2">
          <img className="h-6 w-6" src={socialMediaIcons?.[link?.type]} />
          {socialMediaTitle}
        </span>
        <img
          src={RightArrowSvg}
          alt="Right Arrow"
          className=" invert-100 brightness-100h-6 w-6"
        />
      </a>
    </div>
  );
};
const LivePreview = ({ links }: LivePreviewProps) => {
  return (
    <div className="flex flex-col items-center justify-center gap-4">
      {/* <div className=" h-28 w-28 rounded-full bg-gray-300" />
      <div className="w-44 h-7 bg-gray-300 rounded-3xl" />
      <div className="w-24 h-6 bg-gray-300 rounded-3xl" /> */}

      <SkeletonLoader className="w-28 h-28 rounded-full " />
      <SkeletonLoader className="w-44 h-7 rounded-3xl" />
      <SkeletonLoader className="w-24 h-6 rounded-3xl" />

      <ul className="grid gap-4 mt-6">
        {links.map((link: Link) => (
          <li key={link.id}>
            <PreviewedLink link={link} />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LivePreview;
