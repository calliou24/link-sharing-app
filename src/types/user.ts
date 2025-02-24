import { LinkType } from "./link";

export type UserType = {
  id: number;
  name: string;
  email: string;
  bio: string;
  profilePicture: string;
  links?: LinkType[];
  backgroundImage: string;
  backgroundColor: string;
  backgroundEffect: string;
};
