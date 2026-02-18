import type { User } from "../types/user";
import users from "../../users.json";

export const getAllUsers = async (): Promise<User[]> => {
  // In a real app this might be an HTTP request; here it's synchronous static data.
  return users as User[];
};

