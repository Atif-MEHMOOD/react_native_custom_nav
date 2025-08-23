export interface User {
  user_id: number;
  email: string;
  fname: string;
  access_code:string
}

export interface LoginResponse {
  status: boolean;
  msg: string;
  detail?: string;
  clinic_name?: string;
  show_intro_screens?: boolean;
  onboarding?: boolean;
  show_signature_screen?: boolean;
  confirmed_by_user?: number;
  confirmed_by_admin?: number;
  data: User;
}