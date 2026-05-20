import initSqlJs from 'sql.js';
import fs from 'fs';

initSqlJs().then(SQL => {
  const db = new SQL.Database(fs.readFileSync('data/bloodbank.db'));
  const res = db.exec("SELECT id, name, role, hospital_id FROM users WHERE role = 'HOSPITAL'");
  console.log(JSON.stringify(res, null, 2));
  
  const reqs = db.exec("SELECT * FROM blood_requests");
  console.log(JSON.stringify(reqs, null, 2));

  const hosp = db.exec("SELECT * FROM hospitals");
  console.log(JSON.stringify(hosp, null, 2));
}).catch(console.error);
