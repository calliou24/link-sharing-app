//constants
import { BACKEND_URL } from "./api_constants";

const url = BACKEND_URL + "/logout";
export const api_logout = async () => {
  const params: RequestInit = {
    method: "POST",
    credentials: "include",
  };

  const responseLogin = await fetch(url, params);

  if (responseLogin.status !== 200) {
    return responseLogin;
  }

  return await responseLogin.json();
};
