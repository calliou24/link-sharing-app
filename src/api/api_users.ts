//types
import { GenericResponse } from "../types/api_responses";
import { UserType } from "../types/user";

//constants
import { BACKEND_URL, PROTECTED_ROUTE } from "./api_constants";
import { config_middleware } from "./config_middleware";

export async function api_getUser(
  id: number
): Promise<UserType | GenericResponse> {
  const url = BACKEND_URL + PROTECTED_ROUTE + "/user/" + id;

  const params: RequestInit = {
    method: "GET",
    credentials: "include",
  };

  const responseUser = await config_middleware({ url, params });

  return await responseUser.json();
}

export async function api_updateUser({
  id,
  name,
  email,
  bio,
  profilePicture,
}: {
  id?: number;
  name?: string;
  email?: string;
  bio?: string;
  profilePicture?: string;
}): Promise<GenericResponse | UserType> {
  const url = BACKEND_URL + PROTECTED_ROUTE + "/user/" + id;

  const body: UserType = {} as UserType;

  if (name) {
    body.name = name;
  }
  if (email) {
    body.email = email;
  }
  if (bio) {
    body.bio = bio;
  }
  if (profilePicture) {
    body.profilePicture = profilePicture;
  }

  const params: RequestInit = {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(body),
  };

  const responseUser = await config_middleware({ url, params });

  return await responseUser.json();
}
