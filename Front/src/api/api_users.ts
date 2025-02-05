import { User } from "../types/user";
import { BACKEND_URL } from "./api_constants";

export async function api_createUser({ user }: { user: User }) {
  const url = BACKEND_URL + "/";

  const params: RequestInit = {  
    method: "GET",
    // headers: {
    //   "Content-Type": "application/json",
    // },
    // body: JSON.stringify(user),
  };

  return await fetch(url, params); 
}
