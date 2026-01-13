require("dotenv").config();
const bcrypt = require("bcrypt");
const pool = require("./db");

(async () => {
  const naam = "Admin";
  const email = "admin@voedselbank.local";
  const password = "Admin123!";
  const hash = await bcrypt.hash(password, 10);

  const [roles] = await pool.query("SELECT id FROM roles WHERE name = ?", ["DIRECTIE"]);
  if (!roles[0]) throw new Error("Role DIRECTIE not found. Insert roles first.");
  const roleId = roles[0].id;

  const [existing] = await pool.query("SELECT id FROM users WHERE email = ?", [email]);
  if (existing[0]) {
    console.log("Admin bestaat al:", email);
    process.exit(0);
  }

  await pool.query(
    "INSERT INTO users (naam, email, password_hash, role_id) VALUES (?,?,?,?)",
    [naam, email, hash, roleId]
  );

  console.log("Admin created:");
  console.log("email:", email);
  console.log("password:", password);
  console.log("role_id:", roleId);

  process.exit(0);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
