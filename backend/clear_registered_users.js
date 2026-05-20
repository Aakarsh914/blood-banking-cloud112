import { query } from "./src/config/db.js";

async function clearRegisteredUsers() {
  try {
    console.log("Deleting DONOR and RECEIVER accounts from the database...");
    
    // Optional: Also clear appointments or requests associated with these users?
    // Using cascade delete or just letting them be orphaned. 
    // SQLite by default might not enforce foreign keys strictly unless PRAGMA foreign_keys = ON;
    await query("DELETE FROM users WHERE role IN ('DONOR', 'RECEIVER')");
    
    console.log("Successfully removed all registered user emails (DONOR/RECEIVER).");
    console.log("Admins and Hospital Admins were kept intact so you can still log into the dashboard.");
  } catch (err) {
    console.error("Error clearing users:", err);
  }
}

clearRegisteredUsers();
