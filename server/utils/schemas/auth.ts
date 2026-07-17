import { int, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const usersTable = sqliteTable("users_table", {
  id: int().primaryKey().unique(),
  name: text().notNull(),
  email: text().notNull().unique(),
  password: text().notNull(),
});
