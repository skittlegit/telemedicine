import { User, type Role } from "@/lib/models/User";

/**
 * Names of the active users with a role, keyed by user id. Public listings use
 * it to leave out applicants still awaiting approval and disabled accounts.
 * Call `connectDB()` first.
 */
export async function activeUserNames(role: Role): Promise<Map<string, string>> {
  const users = await User.find({ role, status: "active" })
    .select("name")
    .lean<Array<{ _id: unknown; name: string }>>();
  return new Map(users.map((u) => [String(u._id), u.name]));
}

/** Escape user input for use inside a RegExp. */
export function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
