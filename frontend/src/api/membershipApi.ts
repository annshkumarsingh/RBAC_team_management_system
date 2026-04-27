import { apiFetch } from "./client";
import type { ApiResponse, UserPermissionsResponse } from "../types";

export const assignRole = async (payload: {
  userId: string;
  teamId: string;
  roleIds: string[];
}): Promise<ApiResponse<unknown>> => {
  return apiFetch<ApiResponse<unknown>>("/memberships/assign-role", {
    method: "POST",
    body: payload,
  });
};

export const getUserPermissionsInTeam = async ({
  userId,
  teamId,
}: {
  userId: string;
  teamId: string;
}): Promise<ApiResponse<UserPermissionsResponse>> => {
  return apiFetch<ApiResponse<UserPermissionsResponse>>(
    "/memberships/permissions",
    {
      params: {
        userId,
        teamId,
      },
    }
  );
};