import { query } from "./src/config/db.js";

async function addHospitals() {
  const newHospitals = [
    [4, 'ASCOMS (Acharya Shri Chander College of Medical Sciences)', 'Jammu'],
    [5, 'Ujala Cygnus JK Medicity Hospital', 'Jammu'],
    [6, 'Pulse Hospital and Research Center', 'Jammu'],
    [7, 'Bee Enn General Hospital', 'Jammu'],
    [8, 'Ankur Maitrika Multispeciality Hospital', 'Jammu'],
    [9, 'AIIMS Jammu', 'Vijaypur']
  ];

  try {
    for (const [id, name, city] of newHospitals) {
      // Use INSERT OR IGNORE just in case
      await query(
        `INSERT OR IGNORE INTO hospitals (id, name, city) VALUES ($1, $2, $3)`,
        [id, name, city]
      );
    }
    console.log("Successfully added new hospitals to the database.");
  } catch (err) {
    console.error("Error adding hospitals:", err);
  }
}

addHospitals();
