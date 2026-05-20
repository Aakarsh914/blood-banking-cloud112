import fs from "fs";
import path from "path";
import initSqlJs from "sql.js";

async function run() {
  const SQL = await initSqlJs();
  const dbPath = path.resolve("./data/bloodbank.db");
  
  if (!fs.existsSync(dbPath)) {
    console.log("No existing database found. Skipping migration.");
    return;
  }

  const fileBuffer = fs.readFileSync(dbPath);
  const db = new SQL.Database(fileBuffer);

  try {
    console.log("Starting migration for RECEIVER role...");
    
    // Disable foreign keys temporarily
    db.exec("PRAGMA foreign_keys=OFF;");
    
    // Create new users table with the updated CHECK constraint
    db.exec(`
      CREATE TABLE users_new (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        name TEXT NOT NULL,
        role TEXT DEFAULT 'DONOR' CHECK (role IN ('DONOR', 'HOSPITAL', 'ADMIN', 'RECEIVER')),
        hospital_id INTEGER,
        blood_group TEXT,
        aadhar_number TEXT,
        latitude REAL,
        longitude REAL,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (hospital_id) REFERENCES hospitals(id) ON DELETE SET NULL
      );
    `);
    
    // Copy data from the old users table to the new one
    db.exec("INSERT INTO users_new SELECT * FROM users;");
    
    // Drop the old users table
    db.exec("DROP TABLE users;");
    
    // Rename the new table to 'users'
    db.exec("ALTER TABLE users_new RENAME TO users;");
    
    // Re-enable foreign keys
    db.exec("PRAGMA foreign_keys=ON;");
    
    // Save the changes back to the file
    const data = db.export();
    fs.writeFileSync(dbPath, Buffer.from(data));
    
    console.log("Migration completed successfully.");
  } catch (err) {
    console.error("Migration failed:", err);
  }
}

run();
