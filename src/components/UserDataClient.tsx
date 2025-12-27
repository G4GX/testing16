"use client";

import { deleteUser } from "@/app/actions/users";
import { supabase } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type TUser = {
  id: number;
  username: string;
  email: string;
};

type TInitialUsers = {
  initialUsers: TUser[];
}

export default function UserDataClient({ initialUsers }: TInitialUsers) {
  const router = useRouter();

  const [users, setUsers] = useState<TUser[]>(initialUsers);

  useEffect(() => {
    const channel = supabase
      .channel("users-realtime")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "users" },
        (payload) => {
          switch (payload.eventType) {
            case "INSERT":
              setUsers((prevUsers) => [...prevUsers, payload.new as TUser]);
              break;
            case "DELETE":
              setUsers((prevUsers) =>
                prevUsers.filter((user) => user.id !== payload.old.id)
              );
              break;
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const handleRemoveUser = (userId: number) => {
    deleteUser(userId);
    router.refresh();
  };

  return (
    <ul className="mt-6 space-y-2">
      {users.map((user) => (
        <li key={user.id} className="border p-2">
          <p>Username: {user.username}</p>
          <p>Email: {user.email}</p>
          <button onClick={() => handleRemoveUser(user.id)} className="mt-2 p-2 border bg-red-500 text-black cursor-pointer">Delete User</button>
        </li>
      ))}
    </ul>
  );
}