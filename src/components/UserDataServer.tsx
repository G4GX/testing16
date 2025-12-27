import { getUsers } from "@/data/getUsers";
import UserDataClient from "./UserDataClient";

export default async function UserData() {
  const users = await getUsers();
  
  if (!users || users.length === 0) {
    return <p className="mt-4">No users found</p>;
  }

  return (
    <UserDataClient initialUsers={users} />
  );
}