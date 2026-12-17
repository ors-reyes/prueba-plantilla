import { connection } from "next/server";
import { getUserRole } from "@/lib/auth";

export default async function UserInfo() {
  await connection();
  const { user, role } = await getUserRole();

  return (
    <p>
      Sesión iniciada como <strong>{user?.email}</strong> ({role})
    </p>
  );
}