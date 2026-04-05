import type { User } from "./User"

export interface Message {
  id: number
  body: string
  created_at: string
  user: Pick<User, "id" | "name">
}
