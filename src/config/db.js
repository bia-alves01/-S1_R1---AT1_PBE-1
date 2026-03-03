import mysql from 'mysql2/promise';
import 'dotenv/config';

const pool = mysql.createPool({
    host:process.env.HOST,
    user: process.env.USER,
    password: process.env.PASSWORD,
    database: process.env.DATABASE,
    port: Number(process.env.PORT_MYSQL),
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
});

console.log("DB_USER:", process.env.DB_USER);

//port: process.env.PORT_MYSQL,
export default pool;