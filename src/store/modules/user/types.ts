export type RoleType = '' | '*' | 'reseller' | 'user' | 'admin';
export interface UserState {
  user_id?: string;
  account?: string;
  name?: string;
  avatar?: string;
  email?: string;
  phone?: string;
  created_at?: string;
  expires_at?: string;
  role: RoleType;
  rid?: number;
  need_change_password?: boolean;
  skip_old_password?: boolean;
  need_two_factor?: boolean;
  need_bind_two_factor?: boolean;
  two_factor_force?: boolean;
}
