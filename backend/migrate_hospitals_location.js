import { query } from "./src/config/db.js";

async function migrateHospitalLocation() {
  try {
    console.log("Adding latitude and longitude to hospitals table...");
    try {
      await query("ALTER TABLE hospitals ADD COLUMN latitude REAL");
      await query("ALTER TABLE hospitals ADD COLUMN longitude REAL");
      console.log("Columns added successfully.");
    } catch (err) {
      if (err.message.includes("duplicate column name")) {
        console.log("Columns already exist, skipping ALTER TABLE.");
      } else {
        throw err;
      }
    }

    const updates = [
      { id: 1, lat: 32.7300, lng: 74.8600 },
      { id: 2, lat: 32.7250, lng: 74.8500 },
      { id: 3, lat: 33.0000, lng: 74.9000 },
      { id: 4, lat: 32.7500, lng: 74.8800 },
      { id: 5, lat: 32.7100, lng: 74.8400 },
      { id: 6, lat: 32.7000, lng: 74.8300 },
      { id: 7, lat: 32.7400, lng: 74.8700 },
      { id: 8, lat: 32.7150, lng: 74.8450 },
      { id: 9, lat: 32.5500, lng: 75.0100 }
    ];

    for (const hosp of updates) {
      await query("UPDATE hospitals SET latitude = $1, longitude = $2 WHERE id = $3", [hosp.lat, hosp.lng, hosp.id]);
    }
    
    console.log("Successfully migrated hospital locations.");
  } catch (err) {
    console.error("Migration error:", err);
  }
}

migrateHospitalLocation();
