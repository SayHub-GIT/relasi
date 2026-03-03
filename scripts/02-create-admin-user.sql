-- Script untuk setup admin user di Supabase


-- Update user dengan email admin@relasi.com menjadi admin
UPDATE users 
SET role = 'admin' 
WHERE email = 'admin@relasi.com';

-- Verifikasi
SELECT id, email, full_name, role FROM users WHERE email = 'admin@relasi.com';
