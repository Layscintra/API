import mysql from "mysql2/promise";
 const db = await mysql.createPool({
  host: "localhost",
  user: "root",
  password: "1234",
  database: "escola",
  port: 3306,
});

console.log("✅ Conectado ao banco de dados dbescola!");

export default db 