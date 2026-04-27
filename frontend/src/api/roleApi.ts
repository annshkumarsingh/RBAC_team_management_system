import { apiFetch } from "./client";
import type { ApiResponse, Role } from "../types";

export const getRoles = async (): Promise<ApiResponse<Role[]>> => {
  return apiFetch<ApiResponse<Role[]>>("/roles");
};