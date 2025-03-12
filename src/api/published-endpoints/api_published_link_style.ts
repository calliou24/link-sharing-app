import { BACKEND_URL } from "../api_constants";

import { LinkStyle } from "../../types/linkStyle";

export async function api_getPublishedUserLinkStyle(
  userId: number
): Promise<LinkStyle> {
  const url = BACKEND_URL + "/user/" + userId + "/linkStyle";

  const params: RequestInit = {
    method: "GET",
    credentials: "include",
  };

  const responseLinkStyle = await fetch(url, params);

  return await responseLinkStyle.json();
}
