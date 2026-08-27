-- Migration number: 0002 	 2026-08-12T15:58:40.190Z
CREATE TABLE users_table (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  password TEXT NOT NULL
);