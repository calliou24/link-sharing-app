import { GenericResponse } from "../../types/api_responses";
import { LinkType } from "../../types/link";
import { BACKEND_URL } from "../api_constants";

export async function api_getPublishedUserLinks(
  userId: number
): Promise<GenericResponse | LinkType[]> {
  const url = BACKEND_URL + "/user/" + userId + "/links";

  const params: RequestInit = {
    method: "GET",
    credentials: "include",
  };

  const responseLinks = await fetch(url, params);

  return await responseLinks.json();
}
