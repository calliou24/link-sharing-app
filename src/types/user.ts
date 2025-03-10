import { LinkType } from "./link";

export type UserType = {
  id: number;
  name: string;
  email: string;
  bio: string;
  userName: string;
  profilePicture: string;
  links?: LinkType[];
  textColor: string;
  backgroundImage: string;
  backgroundColor: string;
  backgroundEffect: string;
};
