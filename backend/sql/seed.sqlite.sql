INSERT OR IGNORE INTO hospitals (id, name, city, latitude, longitude) VALUES
  (1, 'Government Medical College (GMC)', 'Jammu', 32.7300, 74.8600),
  (2, 'SMGS Hospital', 'Jammu', 32.7250, 74.8500),
  (3, 'Narayana Superspeciality Hospital', 'Katra', 33.0000, 74.9000),
  (4, 'ASCOMS (Acharya Shri Chander College of Medical Sciences)', 'Jammu', 32.7500, 74.8800),
  (5, 'Ujala Cygnus JK Medicity Hospital', 'Jammu', 32.7100, 74.8400),
  (6, 'Pulse Hospital and Research Center', 'Jammu', 32.7000, 74.8300),
  (7, 'Bee Enn General Hospital', 'Jammu', 32.7400, 74.8700),
  (8, 'Ankur Maitrika Multispeciality Hospital', 'Jammu', 32.7150, 74.8450),
  (9, 'AIIMS Jammu', 'Vijaypur', 32.5500, 75.0100);

INSERT OR IGNORE INTO users (id, email, password_hash, name, role, hospital_id, blood_group) VALUES
  (1, 'sahniaakarsh6@gmail.com', '$2b$10$9zC1UGdn8FFRpoJ1Tfavv./gzwbxz.jVcCfMg6V6dllSaWTjXmPZm', 'Admin User', 'ADMIN', NULL, NULL),
  (2, 'admin_gmc@test.com', '$2b$10$SY5ZumI5/a3JOsQ3btQ0HuEQBIq5KKlIE19AkiNs2/bACVJy83lH6', 'GMC Hospital Admin', 'HOSPITAL', 1, NULL),
  (3, 'admin_smgs@test.com', '$2b$10$SY5ZumI5/a3JOsQ3btQ0HuEQBIq5KKlIE19AkiNs2/bACVJy83lH6', 'SMGS Hospital Admin', 'HOSPITAL', 2, NULL),
  (4, 'admin_narayana@test.com', '$2b$10$SY5ZumI5/a3JOsQ3btQ0HuEQBIq5KKlIE19AkiNs2/bACVJy83lH6', 'Narayana Hospital Admin', 'HOSPITAL', 3, NULL),
  (5, 'donor@test.com', '$2b$10$9zC1UGdn8FFRpoJ1Tfavv./gzwbxz.jVcCfMg6V6dllSaWTjXmPZm', 'John Doe', 'DONOR', NULL, 'O+');


