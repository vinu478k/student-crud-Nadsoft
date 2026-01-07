const pool = require("../config/db").pool;

exports.addStudent = async (req, res) => {
    const { name, email, age, marks } = req.body;
    try {
        const result = await pool.query(
            "INSERT INTO students (name, email, age) VALUES ($1, $2, $3) RETURNING *",
            [name, email, age]
        );

        const studentId = result.rows[0].id;

        if (marks?.length) {

            const insertPromises = marks.map((m) =>
                pool.query(
                    "INSERT INTO marks(student_id, subject, marks) VALUES ($1, $2, $3) RETURNING *",
                    [studentId, m.subject, m.marks]
                )
            );
            await Promise.all(insertPromises);
        }

        res.status(201).json({ student: result.rows[0] });
    } catch (error) {
        if (error.code == '23505') {
            res.status(400).send("Email already exists.");
        }
        else {
            res.status(500).send("❌ Internal Server Error");
        }
    }
};

exports.getStudents = async (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;
    const offset = (page - 1) * limit;
    try {
        const students = await pool.query("select * from students order by id limit $1 offset $2", [limit, offset]);

        const totalStud = await pool.query("select count(*) from students");


        res.status(200).json({
            total: totalStud.rows[0].count,
            page,
            limit,
            students: students.rows,
        });
    }
    catch (error) {
        res.status(500).send("Internal Server Error");
    }
}

exports.getStudent = async (req, res) => {
    const id = req.params.id;
    try {
        let student = await pool.query("select * from students where id = $1", [id]);

        if (student.rows.length == 0) {
            res.status(404).send("Student Not Found");
        }
        res.status(200).json({ students: student.rows[0] });
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal Server Error");
    }
}

exports.updateStudent = async (req, res) => {
    const id = req.params.id;

    const { name, email, age } = req.body;
    try {
        const result = await pool.query(
            "update students set name=$1, email=$2, age=$3 where id=$4 RETURNING *",
            [name, email, age, id]
        )
        if (result.rows.length == 0) {
            res.status(404).send("Student Not Found");
        }
        res.status(200).json({ student: result.rows[0] });
    }
    catch (error) {
        res.status(500).send("Internal Server Error");
    }
}

exports.deleteStudent = async (req, res) => {
    const id = req.params.id
    try {
        const result = await pool.query("delete from students where id = $1 RETURNING *", [id]);
        if (result.rows.length == 0) {
            res.status(404).send("Student not found")
        }
        res.status(200).send("Student deleted successfully");
    }
    catch (err) {
        res.status(500).send("Internal Server Error");
    }
}