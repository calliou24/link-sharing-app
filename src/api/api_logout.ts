//constants
import { BACKEND_URL } from "./api_constants";

export const api_logout = async () => {
  const url = BACKEND_URL + "/logout";

  const params: RequestInit = {
    method: "POST",
    credentials: "include",
  };

  const responseLogin = await fetch(url, params);

  return await responseLogin.json();
};
