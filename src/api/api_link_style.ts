import { LinkStyle } from "../types/linkStyle";
import { BACKEND_URL, PROTECTED_ROUTE } from "./api_constants";
import { config_middleware } from "./config_middleware";

export async function api_getUserLinkStyle(userId: number): Promise<LinkStyle> {
  const url = BACKEND_URL + PROTECTED_ROUTE + "/user/" + userId + "/linkStyle";

  const params: RequestInit = {
    method: "GET",
    credentials: "include",
  };

  const responseUser = await config_middleware({ url, params });

  return await responseUser.json();
}

export async function api_UpdateUserLinkStyle({
  userId,
  linkStyleBody,
}: {
  userId: number;
  linkStyleBody: {
    linkEffect?: string;
    linkRoundness?: string;
    linkBorder?: string;
    linkShadow?: string;
    linkTextAlign?: string;
    linkIconAlign?: string;
  };
}): Promise<LinkStyle> {
  const url = BACKEND_URL + PROTECTED_ROUTE + "/user/" + userId + "/linkStyle";

  let body = {} as LinkStyle;

  if (linkStyleBody.linkEffect) {
    body.linkEffect = linkStyleBody.linkEffect;
  }
  if (linkStyleBody.linkRoundness) {
    body.linkRoundness = linkStyleBody.linkRoundness;
  }
  if (linkStyleBody.linkBorder) {
    body.linkBorder = linkStyleBody.linkBorder;
  }

  if (linkStyleBody.linkShadow) {
    body.linkShadow = linkStyleBody.linkShadow;
  }
  if (linkStyleBody.linkTextAlign) {
    body.linkTextAlign = linkStyleBody.linkTextAlign;
  }
  if (linkStyleBody.linkIconAlign) {
    body.linkIconAlign = linkStyleBody.linkIconAlign;
  }

  const params: RequestInit = {
    method: "PUT",
    credentials: "include",
    body: JSON.stringify(body),
  };

  const responseUser = await config_middleware({ url, params });

  return await responseUser.json();
}
