const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');

async function migrate() {
  console.log("Connecting to MySQL...");
  try {
    const connection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: 'root',
      multipleStatements: true
    });

    console.log("Connected! Reading schema file...");
    const schemaSql = fs.readFileSync(path.join(__dirname, 'mysql_schema.sql'), 'utf-8');

    console.log("Executing schema...");
    await connection.query(schemaSql);
    console.log("Schema executed successfully.");

    console.log("Creating default admin user...");
    const passwordHash = await bcrypt.hash('admin123', 10);
    const email = 'admin@fkihbensalah.ma';
    
    // Check if user exists
    const [rows] = await connection.query("SELECT * FROM admin_users WHERE email = ?", [email]);
    if (rows.length === 0) {
      const crypto = require('crypto');
      await connection.query(
        "INSERT INTO admin_users (id, email, password_hash) VALUES (?, ?, ?)",
        [crypto.randomUUID(), email, passwordHash]
      );
      console.log(`Admin user created: ${email} / admin123`);
    } else {
      console.log("Admin user already exists.");
    }

    await connection.end();
    console.log("Migration completed!");
  } catch (err) {
    console.error("Migration failed:", err);
  }
}

migrate();
