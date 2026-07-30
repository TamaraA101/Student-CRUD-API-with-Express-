const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

const students = [];

// create student
app.post("/students", (req, res) => {
    const { matNumber, name, age, emailAddress, homeAddress, guardianName, nextKin, phoneNumber } = req.body;

    // validate required fields
    const requiredFields = [
        matNumber,
        name,
        age,
        emailAddress,
        homeAddress,
        guardianName,
        nextKin,
        phoneNumber
    ]

    if ( requiredFields.some(field => !field)) {
        return res.status(400).json({
            error: "Please fill all required sections"
        });
    }

    // check for duplicate matriculation number
    const existingStudent = students.find(
        student => student.id === matNumber
    );

    if (existingStudent) {
        return res.status(400).json({
            message: "Student already exists"
        });
    };

    // create new student
    const newStudent = {
        id: matNumber,
        matNumber,
        name,
        age,
        emailAddress,
        homeAddress,
        guardianName,
        nextKin,
        phoneNumber
    }

    // save the student
    students.push(newStudent);

    // return the response
    res.status(201).json(newStudent);
});


// get all student
app.get("/students", (req, res) => {
    res.status(200).json(students);
});


// get student by id
app.get("/students/:id", (req, res) => {
    const studentId = req.params.id;
    const student =students.find((s) => s.id === studentId);

    if (!student) {
        return res.status(404).json({ 
            error: "Student not found" });
    }

    res.status(200).json(student);
});

// update student information
app.put("/students/:id", (req, res) => {
    const studentId = req.params.id;
    const {matNumber, name, age, emailAddress, homeAddress, guardianName, nextKin, phoneNumber, } = req.body;

    // validate required fields
    const requiredFields = [
        matNumber,
        name,
        age,
        emailAddress,
        homeAddress,
        guardianName,
        nextKin,
        phoneNumber
    ]

    if ( requiredFields.some(field => !field)) {
        return res.status(400).json({
            error: "Please fill all required sections"
        });
    }

    // find the student
    const student = students.find((s) => s.id === studentId);

    if (!student) {
        return res.status(404).json({ 
            error: "Student not found" });
    };

    // update student
    student.name = name;
    student.matNumber = matNumber;
    student.age = age;
    student.emailAddress = emailAddress;
    student.homeAddress = homeAddress;
    student. guardianName =  guardianName;
    student.nextKin = nextKin;
    student.phoneNumber = phoneNumber
     

    res.status(200).json(student);
})

// delete a student
app.delete("/students/:id", (req, res) => {
    const studentId = req.params.id;
    const studentIndex = students.findIndex((s) => s.id === studentId);
        if (studentIndex === -1) {

            return res.status(404).json({error: "Student not found" });
        }

    students.splice(studentIndex, 1);
    res.status(200).json({ message: "Student deleted successfully" });
});

app.listen(PORT, () => {
    console.log(`Server is running on port:${PORT}`);
});