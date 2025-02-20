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
    method: "POST",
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

export async function api_deleteUserLink({
  linkId,
  userId,
}: {
  linkId: number;
  userId: number;
}): Promise<GenericResponse> {
  const url =
    BACKEND_URL + PROTECTED_ROUTE + "/user/" + userId + "/links/" + linkId;

  const params: RequestInit = {
    method: "DELETE",
    credentials: "include",
  };

  const responseDeleteUserLink = await config_middleware({
    url,
    params,
  });

  return await responseDeleteUserLink.json();
}

export async function api_updateUserLinksOrder({
  userId,
  linksOrder,
}: {
  userId: number;
  linksOrder: Array<{ linkId: number; number: number }>;
}) {
  const url =
    BACKEND_URL + PROTECTED_ROUTE + "/user/" + userId + "/links/order";

  const params: RequestInit = {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(linksOrder),
  };

  const responseUpdateUserLinksOrder = await config_middleware({
    url,
    params,
  });

  return await responseUpdateUserLinksOrder.json();
}

export async function api_updateUserLink({
  link,
  userId,
}: {
  link: LinkType;
  userId: number;
}): Promise<GenericResponse | LinkType> {
  const url =
    BACKEND_URL + PROTECTED_ROUTE + "/user/" + userId + "/links/" + link.id;

  const params: RequestInit = {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(link),
  };

  const responseUpdateUserLink = await config_middleware({
    url,
    params,
  });

  return await responseUpdateUserLink.json();
}
