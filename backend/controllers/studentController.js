const Student = require('../models/student');

// Create Student
exports.createStudent = async (req, res) => {
    try {
        const student = new Student(req.body);
        await student.save();
        res.send(student);
    } catch (err) {
        res.status(500).send({ message: "Error creating student", error: err });
    }
};

// Get All Students
exports.getStudents = async (req, res) => {
    try {
        const students = await Student.find();
        res.send(students);
    } catch (err) {
        res.status(500).send({ message: "Error fetching students", error: err });
    }
};

// Update Student
exports.updateStudent = async (req, res) => {
    try {
        await Student.findByIdAndUpdate(req.params.id, req.body);
        res.send("Updated Successfully");
    } catch (err) {
        res.status(500).send({ message: "Error updating student", error: err });
    }
};

// Delete Student
exports.deleteStudent = async (req, res) => {
    try {
        await Student.findByIdAndDelete(req.params.id);
        res.send("Deleted Successfully");
    } catch (err) {
        res.status(500).send({ message: "Error deleting student", error: err });
    }
};
