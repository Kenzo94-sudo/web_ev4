import mysql from 'mysql2/promise';

export const pool = mysql.createPool({
  host: '127.0.0.1',
  user: 'root',       // Prueba con 'root', si falla cambia a 'root1'
  port: 3306,          // Prueba con 3306, si falla cambia a 3307 (mira XAMPP)
  password: '', 
  database: 'tienda_pepe'
});