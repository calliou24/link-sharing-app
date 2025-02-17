import { BACKEND_URL } from "./api_constants";

export async function api_login({ credential }: { credential: string }) {
  const url = BACKEND_URL + "/login";

  const params: RequestInit = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify({ credential }),
  };

  const responseLogin = await fetch(url, params);

  return await responseLogin.json();
}
