const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "students_db",
});

db.connect((err) => {
  if (err) {
    console.log("Database connection failed");
  } else {
    console.log("MySQL Connected");
  }
});


app.get("/students", (req, res) => {
  const sql = "SELECT * FROM students";

  db.query(sql, (err, result) => {

    if (err) 
    {
      res.json(err);
    } 
    else 
    {
      res.json(result);
    }

  });

});


app.post("/students", (req, res) => {

  const { name, email, age } = req.body;

  const sql = "INSERT INTO students (name,email,age) VALUES (?,?,?)";

  db.query(sql, [name, email, age], (err, result) => {

    if (err) {
      res.json(err);
    } else {
      res.json({ message: "Student Added" });
    }

  });

});


app.delete("/students/:id", (req, res) => {

  const id = req.params.id;
  const sql = "DELETE FROM students WHERE id=?";

  db.query(sql, [id], (err, result) => {

    if (err) 
    {
      res.json(err);
    } 
    else 
    {
      res.json({ message: "Student Deleted" });
    }

  });

});


app.put("/students/:id", (req, res) => {

  const id = req.params.id;
  const { name, email, age } = req.body;

  const sql ="UPDATE students SET name=?, email=?, age=? WHERE id=?";

  db.query(sql, [name, email, age, id], (err, result) => {

    if (err) 
    {
      res.json(err);
    } 
    else 
    {
      res.json({ message: "Student Updated" });
    }

  });

});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});