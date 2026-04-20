// connect + create DB + create tables
const mysql = require('mysql2/promise');
async function connectDb() {
  try {
    // Step 1: connect WITHOUT database first
    const connection = await mysql.createConnection({
      host: '127.0.0.1',
      user: 'root',
      password: 'TasHR24mm' // change if your MySQL password is different
    });

    // Step 2: create database if not exists
    await connection.query(
      'CREATE DATABASE IF NOT EXISTS mycvproject'
    );

    await connection.end();

    // Step 3: create pool WITH database
    pool = mysql.createPool({
      host: '127.0.0.1',
      user: 'root',
      password: 'TasHR24mm',
      database: 'mycvproject',
      waitForConnections: true,
      connectionLimit: 10
    });

    // Step 4: create table if not exists
    await pool.query(`
  CREATE TABLE IF NOT EXISTS person (
    idperson INT AUTO_INCREMENT PRIMARY KEY,
    fName VARCHAR(45),
    lName VARCHAR(45),
    email VARCHAR(100) UNIQUE,
    address VARCHAR(45),
    city VARCHAR(45),
    country VARCHAR(45)
  )
`);

await pool.query(`
  CREATE TABLE IF NOT EXISTS project (
    idproject INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(45),
    person_idperson INT,
    FOREIGN KEY (person_idperson)
    REFERENCES person(idperson)
    ON DELETE CASCADE
  )
`);

await pool.query(`
  CREATE TABLE IF NOT EXISTS course (
    idcourse INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(45),
    person_idperson INT,
    FOREIGN KEY (person_idperson)
    REFERENCES person(idperson)
    ON DELETE CASCADE
  )
`);

await pool.query(`
  CREATE TABLE IF NOT EXISTS language (
    idlanguage INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(45),
    person_idperson INT,
    FOREIGN KEY (person_idperson)
    REFERENCES person(idperson)
    ON DELETE CASCADE
  )
`);

await pool.query(`
  CREATE TABLE IF NOT EXISTS hobby (
    idhobby INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(45),
    person_idperson INT,
    FOREIGN KEY (person_idperson)
    REFERENCES person(idperson)
    ON DELETE CASCADE
  )
`);

await pool.query(`
  CREATE TABLE IF NOT EXISTS training (
    idtraining INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(45),
    person_idperson INT,
    FOREIGN KEY (person_idperson)
    REFERENCES person(idperson)
    ON DELETE CASCADE
  )
`);

    console.log("Database & table ready ✔");

  } catch (err) {
    console.error("DB connection error:", err);
  }
}

// expose pool to other files
function getPool() {
  return pool;
}

module.exports = { connectDb, getPool };