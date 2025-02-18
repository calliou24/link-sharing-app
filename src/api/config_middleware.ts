import Cookies from "universal-cookie";
import { api_logout } from "./api_logout";

export async function config_middleware({
  url,
  params,
}: {
  url: string;
  params: RequestInit;
}) {
  const response = await fetch(url, params);

  const cookies = new Cookies();
  if (response.status === 401) {
    await api_logout();

    cookies.remove("user_id");

    window.location.reload();

    return response;
  }

  return response;
}
