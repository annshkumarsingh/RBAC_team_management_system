import { apiFetch } from "./client";
import type { ApiResponse, User } from "../types";

export const getUsers = async (search = ""): Promise<ApiResponse<User[]>> => {
  return apiFetch<ApiResponse<User[]>>("/users", {
    params: {
      search,
    },
  });
};

export const createUser = async (payload: {
  name: string;
  email: string;
}): Promise<ApiResponse<User>> => {
  return apiFetch<ApiResponse<User>>("/users", {
    method: "POST",
    body: payload,
  });
};