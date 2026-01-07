const express = require("express");
const router = express.Router();
const studentController = require("../controllers/student.controller");

router.route("/")
.post(studentController.addStudent)
.get(studentController.getStudents);

router.route("/:id")
.get(studentController.getStudent)
.put(studentController.updateStudent)
.delete(studentController.deleteStudent);

module.exports = router;