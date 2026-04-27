import { apiFetch } from "./client";
import type { ApiResponse, Team } from "../types";

export const getTeams = async (search = ""): Promise<ApiResponse<Team[]>> => {
  return apiFetch<ApiResponse<Team[]>>("/teams", {
    params: {
      search,
    },
  });
};

export const createTeam = async (payload: {
  name: string;
  description?: string;
}): Promise<ApiResponse<Team>> => {
  return apiFetch<ApiResponse<Team>>("/teams", {
    method: "POST",
    body: payload,
  });
};