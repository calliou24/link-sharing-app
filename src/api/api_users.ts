import { UserType } from "../types/user";
import { BACKEND_URL, PROTECTED_ROUTE } from "./api_constants";

export async function api_getUser(id: Number): Promise<UserType> {
  const url = BACKEND_URL + PROTECTED_ROUTE + "/user/" + id;

  const params: RequestInit = {
    method: "GET",
    credentials: "include",
  };

  const responseUser = await fetch(url, params);

  return await responseUser.json();
}
