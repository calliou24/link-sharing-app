import { LinkType } from "./link";

export type User = {
  name: string;
  email: string;
  bio: string;
  profilePicture: string;
  links?: LinkType[];
};
