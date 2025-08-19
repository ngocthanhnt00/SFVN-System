import { UserRoles } from "../enum/users.enum";

export type UserBasicType = {
  id: number;
  name: string;
  email: string;
  phone: number;
  birthday: string;
  role: UserRoles;
  image: string;
  citizen_id_number: string;
  adddress?: string;
  permissions: [];
};
