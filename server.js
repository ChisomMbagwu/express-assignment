// import express
const express = require('express');

// IMPORT UUID
const { v4: uuid } = require('uuid')

// IMPORT DATABASE
const studentDB = require('./studentDB.json');

// IMPORT FS MODULE
const fs = require ("fs")

// CREATE A PORT
const PORT = 8080;

// INSTANTIATE YOUR EXPRESS
const app = express();

// USE THE EXPRESS BODY-PARSER
app.use (express.json ());

// WELCOME PAGE Response
app.get('/', (req, res) => {
    res.send('Welcome to FESTAC Hub')
});

const writeToDB= (content) => {
    fs.writeFile('./studentDB.json', JSON.stringify (content, null, 2), 'utf-8', (error, data) => {
        if (error) {
            console.log('Error writing to file', error);
        } else {
            data
        }
    })}

// CREATE A NEW STUDENT
app.post('/create-student', (req, res) => {
    const { name, isMaried, role, gender, age } = req.body;
    const student = {
        id: uuid(),
        name,
        role,
        gender,
        age,
        isMaried

    };
    studentDB.push(student);

    // INVOKE THE WRITE TO DB FUNCTION
    writeToDB(studentDB);

    res.status(201).json({
        message: "Student created successfully",
        data: student,
    });
});

// GET ALL STUDENTS IN THE DATABASE
app.get('/view-students', (req, res) => { 
        res.status(201).json({
            message: 'Find all students listed below',
            data:studentDB
        });
    });

// // GET A SINGLE STUDENT

app.get("/student/:id", (req, res) => { 
    const studentId = req.params.id;
    const student = studentDB.find((student) => student.id === studentId);

    if (!student) {
        res.status(404).json({
            message: "Student not found",
        });

} else {
    res.status(200).json({
        message: "Student found",
        data: student,
    });
}
});

//UPDATE A STUDENT

app.put("/update-student/:id", (req, res) => {
    const studentId = req.params.id;
    const studentIndex = studentDB.findIndex((student)  => student.id);

    if (studentIndex === -1) {
        res.status(404).json({
message: "Student not found",
});
 } else {
    const updatedStudent = {...studentDB[studentIndex], ...req.body};
    studentDB[studentIndex] = updatedStudent;
    writeToDB(studentDB);
    res.status(200).json({
        message: "Student successfully updated",
        data: updatedStudent
    });
 }
})

// DELETE A STUDENT
app.delete("/delete-student/:id", (req, res) => {
    const studentId = req.params.id;
    const studentIndex = studentDB.findIndex((student) => student.id === studentId);

    if (studentIndex === -1) {
        res.status(404).json({
            message: "Student not found",
        });
    } else {
        studentDB.splice(studentIndex, 1);
        writeToDB(studentDB);
        res.status(200).json({
            message: "Student successfully deleted",
        });
    }
});

// LISTEN TO THE PORT
app.listen(PORT, () => {
    console.log(`Server is running on PORT: ${PORT}`, studentDB)
})