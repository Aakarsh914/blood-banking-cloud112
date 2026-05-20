import { query } from "./src/config/db.js";
import bcrypt from "bcryptjs";

async function addReceiverAndFreeAdmin() {
  try {
    // 1. Create a dummy receiver so you can preview the receiver dashboard
    const passwordHash = await bcrypt.hash("password123", 10);
    const existing = await query("SELECT id FROM users WHERE email = 'receiver@test.com'");
    if (existing.rows.length === 0) {
      await query(
        `INSERT INTO users (email, password_hash, name, role, blood_group, aadhar_number) 
         VALUES ($1, $2, $3, 'RECEIVER', 'O+', '123456789012')`,
        ['receiver@test.com', passwordHash, 'Test Receiver']
      );
      console.log("✅ Created dummy receiver account: receiver@test.com / password123");
    } else {
      await query(
        `UPDATE users SET role = 'RECEIVER', aadhar_number = '123456789012', password_hash = $1 WHERE email = 'receiver@test.com'`,
        [passwordHash]
      );
      console.log("✅ Reset dummy receiver account: receiver@test.com / password123");
    }

    // 2. Note about ADMIN email
    console.log("\n⚠️ NOTE: Your email 'sahniaakarsh6@gmail.com' is currently reserved as the ADMIN account in the database and hardcoded in auth.routes.js.");
    console.log("If you are trying to register a new DONOR or RECEIVER using that specific email, it will always say 'already registered'.");
    console.log("Please use a different email (like test1@gmail.com) for testing registrations.");
  } catch (err) {
    console.error("Error:", err);
  }
}

addReceiverAndFreeAdmin();
