const path = require('path');
const { getPool } = require('../db');

exports.showForm = (req, res) => {
  res.sendFile(path.join(__dirname, '../views/index.html'));
};

exports.submitForm = async (req, res) => {
  try {
    const {
      fName,
      lName,
      email,
      address,
      city,
      country,
      project,
      course,
      language,
      hobby,
      training
    } = req.body;

    const pool = getPool();

    // 1. Insert into person table
    const [result] = await pool.query(
      `INSERT INTO person (fName, lName, email, address, city, country)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [fName, lName, email, address, city, country]
    );

    const personId = result.insertId;

    // 2. Insert into project table
if (project) {
  const projects = project.split(',');

  for (let p of projects) {
    await pool.query(
      'INSERT INTO project (name, person_idperson) VALUES (?, ?)',
      [p.trim(), personId]
    );
  }
}
    // 3. Insert into course table
if (course) {
  const courses = course.split(',');

  for (let c of courses) {
    await pool.query(
      'INSERT INTO course (name, person_idperson) VALUES (?, ?)',
      [c.trim(), personId]
    );
  }
}

    // 4. Insert into language table
if (language) {
  const languages = language.split(',');

  for (let l of languages) {
    await pool.query(
      'INSERT INTO language (name, person_idperson) VALUES (?, ?)',
      [l.trim(), personId]
    );
  }
}
    // 5. Insert into hobby table
if (hobby) {
  const hobbies = hobby.split(',');

  for (let h of hobbies) {
    await pool.query(
      'INSERT INTO hobby (name, person_idperson) VALUES (?, ?)',
      [h.trim(), personId]
    );
  }
}
    // 6. Insert into training table
if (training) {
  const trainings = training.split(',');

  for (let t of trainings) {
    await pool.query(
      'INSERT INTO training (name, person_idperson) VALUES (?, ?)',
      [t.trim(), personId]
    );
  }
}

    res.sendFile(path.join(__dirname, '../views/saved.html'));

  } catch (err) {
    console.error(err);
    res.sendFile(path.join(__dirname, '../views/error.html'));
  }
};