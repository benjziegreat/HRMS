export interface AuthUser {
  employeeId: number;
  employeeNo: string;
  username: string;
  role: 'employee' | 'supervisor' | 'admin';
  firstName: string;
  lastName: string;
  department: string | null;
  position: string | null;
}

export interface LoginResponse {
  success: boolean;
  message?: string;
  user?: AuthUser;
  token?: string;
}
