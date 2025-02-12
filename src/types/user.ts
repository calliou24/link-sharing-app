import { LinkType } from "./link";

export type UserType = {
  name: string;
  email: string;
  bio: string;
  profilePicture: string;
  links?: LinkType[];
};
