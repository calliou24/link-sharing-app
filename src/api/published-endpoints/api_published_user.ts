import { GenericResponse } from "../../types/api_responses";
import { UserType } from "../../types/user";
import { BACKEND_URL } from "../api_constants";

export async function api_getPublishedUser(
  userName: string
): Promise<UserType | GenericResponse> {
  const url = BACKEND_URL + "/user/" + userName;

  const params: RequestInit = {
    method: "GET",
    credentials: "include",
  };

  const responseUser = await fetch(url, params);

  return await responseUser.json();
}
