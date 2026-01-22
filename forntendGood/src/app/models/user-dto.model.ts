
export interface UserDTO {
  id?: number;
  username: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  active: boolean;
  registerDate?: Date | string;
  role: string;
}
