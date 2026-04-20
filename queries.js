const { connectDb, getPool } = require('./db');

async function runQueries() {
  await connectDb();
  const pool = getPool();

  /*console.log("\n===== Q1: Courses per person =====");
  const [q1] = await pool.query(`
    SELECT p.fName, p.lName, COUNT(c.idcourse) AS total
    FROM person p
    LEFT JOIN course c ON c.person_idperson = p.idperson
    GROUP BY p.idperson
    ORDER BY total DESC
  `);
  q1.forEach(r => {
    console.log(`${r.fName} ${r.lName} → ${r.total}`);
  });
*/
  console.log("\n===== Q1: Persons with > 2 courses =====");
  const [q2] = await pool.query(`
    SELECT p.fname, p.lname, COUNT(c.idcourse) AS course_count
    FROM person p 
    JOIN course c ON p.idperson = c.person_idperson
    GROUP BY p.idperson 
    HAVING COUNT(c.idcourse) > 2;
  `);
  q2.forEach(r => {
    console.log(`${r.fname} ${r.lname} → ${r.course_count}`);
  });

  console.log("\n===== Q2: Countries with ≥ 2 persons =====");
  const [q3] = await pool.query(`
    SELECT country, COUNT(country) AS cnt
    FROM person
    GROUP BY country 
    HAVING COUNT(country) >= 2;
  `);
  q3.forEach(r => {
    console.log(`${r.country} → ${r.cnt}`);
  });

  console.log("\n===== Q3: Update emails =====");
  const [q4] = await pool.query(`
    UPDATE person p 
    JOIN project pr 
      ON p.idperson = pr.person_idperson
    SET p.email = CONCAT(p.fname, p.lname, '@company.com');
  `);
  console.log(`Rows updated: ${q4.affectedRows}`);

  console.log("\n===== Q4: Delete courses =====");
  const [q5] = await pool.query(`
    DELETE c 
    FROM course c 
    JOIN person p 
      ON c.person_idperson = p.idperson
    WHERE p.country = 'America';
  `);
  console.log(`Rows deleted: ${q5.affectedRows}`);

  console.log("\n===== Q5: Avg languages per country (>1) =====");
  const [q6] = await pool.query(`
    SELECT country, AVG(l_count) AS avg_languages
    FROM (
      SELECT COUNT(*) AS l_count, p.country
      FROM language l
      JOIN person p 
        ON l.person_idperson = p.idperson
      GROUP BY p.idperson, p.country
    ) AS sub
    GROUP BY country
    HAVING AVG(l_count) > 1;
  `);

  q6.forEach(r => {
    console.log(`${r.country} → ${r.avg_languages}`);
  });
}

module.exports = runQueries;