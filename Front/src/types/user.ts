import { Link } from "./link";

export type User = { 
    firstName: string, 
    lastName: string, 
    email: string,
    links?: Link[]
}