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
  backgroundImage,
  backgroundColor,
  backgroundEffect,
}: {
  id: number;
  name?: string;
  email?: string;
  bio?: string;
  profilePicture?: string;
  backgroundImage?: string;
  backgroundColor?: string;
  backgroundEffect?: string;
}): Promise<GenericResponse | UserType> {
  const url = BACKEND_URL + PROTECTED_ROUTE + "/user/" + id;

  const body = {
    name,
    email,
    bio,
    profilePicture,
    backgroundImage,
    backgroundColor,
    backgroundEffect,
  };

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

export async function api_updateUserProfilePicture({
  id,
  profilePicture,
}: {
  id: number;
  profilePicture?: string;
}): Promise<GenericResponse | UserType> {
  const url = BACKEND_URL + PROTECTED_ROUTE + "/user/" + id + "/pfp";

  const body = {
    profilePicture,
  };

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

export async function api_updateUserBackgroundStyles({
  id,
  textColor,
  backgroundImage,
  backgroundColor,
  backgroundEffect,
}: {
  id: number;
  textColor?: string;
  backgroundImage?: string;
  backgroundColor?: string;
  backgroundEffect?: string;
}): Promise<GenericResponse | UserType> {
  const url = BACKEND_URL + PROTECTED_ROUTE + "/user/" + id + "/background";

  const body = {
    textColor,
    backgroundImage,
    backgroundColor,
    backgroundEffect,
  };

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

export async function api_publishUser({
  userId,
  userName,
}: {
  userId: number;
  userName: string;
}): Promise<UserType | GenericResponse> {
  const url =
    BACKEND_URL + PROTECTED_ROUTE + "/user/" + userId + "/publish/" + userName;

  const params: RequestInit = {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
  };

  const responseUser = await config_middleware({ url, params });

  return await responseUser.json();
}
