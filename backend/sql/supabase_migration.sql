-- 1. Add Latitude and Longitude to the Hospitals table
ALTER TABLE hospitals ADD COLUMN IF NOT EXISTS latitude REAL;
ALTER TABLE hospitals ADD COLUMN IF NOT EXISTS longitude REAL;

-- 2. Update existing hospitals (if their IDs match 1, 2, 3)
UPDATE hospitals SET latitude = 32.7300, longitude = 74.8600 WHERE id = 1;
UPDATE hospitals SET latitude = 32.7250, longitude = 74.8500 WHERE id = 2;
UPDATE hospitals SET latitude = 33.0000, longitude = 74.9000 WHERE id = 3;

-- 3. Insert the new Jammu Hospitals
INSERT INTO hospitals (id, name, city, latitude, longitude) VALUES
  (4, 'ASCOMS (Acharya Shri Chander College of Medical Sciences)', 'Jammu', 32.7500, 74.8800),
  (5, 'Ujala Cygnus JK Medicity Hospital', 'Jammu', 32.7100, 74.8400),
  (6, 'Pulse Hospital and Research Center', 'Jammu', 32.7000, 74.8300),
  (7, 'Bee Enn General Hospital', 'Jammu', 32.7400, 74.8700),
  (8, 'Ankur Maitrika Multispeciality Hospital', 'Jammu', 32.7150, 74.8450),
  (9, 'AIIMS Jammu', 'Vijaypur', 32.5500, 75.0100)
ON CONFLICT (id) DO UPDATE SET 
  name = EXCLUDED.name, 
  city = EXCLUDED.city, 
  latitude = EXCLUDED.latitude, 
  longitude = EXCLUDED.longitude;
