const { initDatabase } = require("../src/db");

const email = process.argv[2]?.trim().toLowerCase();

if (!email) {
  console.error("Uso: node scripts/promover-tecnico.js correo@ejemplo.com");
  process.exit(1);
}

const db = initDatabase();
try {
  const result = db.prepare("UPDATE users SET role = 'tecnico' WHERE email = ?").run(email);
  if (result.changes === 0) {
    console.error("No existe una cuenta con ese correo.");
    process.exitCode = 1;
  } else {
    console.log("La cuenta tiene el rol técnico.");
  }
} finally {
  db.close();
}
