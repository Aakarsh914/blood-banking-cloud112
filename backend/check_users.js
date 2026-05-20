import { query } from "./src/config/db.js";

async function showUsers() {
  const result = await query("SELECT id, email, role, name FROM users");
  console.log("Current users in DB:");
  console.table(result.rows);
}

showUsers();
