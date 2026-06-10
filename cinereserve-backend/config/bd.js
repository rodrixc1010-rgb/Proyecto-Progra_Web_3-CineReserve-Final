// config/bd.js
import mysql from 'mysql2/promise'; // Usamos la versión con Promesas tal como pide el PDF

export const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'cinereserve_db'
});