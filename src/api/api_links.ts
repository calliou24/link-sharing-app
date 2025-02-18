//types
import { GenericResponse } from "../types/api_responses";
import { LinkType } from "../types/link";

//constants
import { BACKEND_URL, PROTECTED_ROUTE } from "./api_constants";

//middleware
import { config_middleware } from "./config_middleware";

export async function api_getUserLinks(
  userId: number
): Promise<GenericResponse | LinkType[]> {
  const url = BACKEND_URL + PROTECTED_ROUTE + "/user/" + userId + "/links";

  const params: RequestInit = {
    method: "GET",
    credentials: "include",
  };

  const responseUser = await config_middleware({ url, params });

  return await responseUser.json();
}

export async function api_createUserLink({
  link,
  userId,
}: {
  link: LinkType;
  userId: Number;
}): Promise<GenericResponse | LinkType> {
  const url = BACKEND_URL + PROTECTED_ROUTE + "/user/" + userId + "/links";

  const params: RequestInit = {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(link),
  };

  const responseCreateUserLink = await config_middleware({
    url,
    params,
  });

  return await responseCreateUserLink.json();
}
