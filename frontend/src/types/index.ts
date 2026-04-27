export interface User {
  _id: string;
  name: string;
  email: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Team {
  _id: string;
  name: string;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Permission {
  id?: string;
  _id?: string;
  key: string;
  label: string;
  description?: string;
}

export interface Role {
  _id?: string;
  id?: string;
  name: string;
  description?: string;
  permissions?: Permission[];
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  meta?: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface UserPermissionsResponse {
  userId: string;
  teamId: string;
  roles: Role[];
  permissions: Permission[];
}