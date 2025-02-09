import { LinkType } from "./link";

export type User = {
  firstName: string;
  lastName: string;
  email: string;
  links?: LinkType[];
};
