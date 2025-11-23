db = require("../database/config");
const express = require("express");
const router = express.Router();

router.post('/store', async (req, res) => {
    const { course_id, student_id } = req.body;
    await db.query("INSERT INTO enrollments (course_id, student_id) VALUES (?, ?)", [course_id, student_id]);
    // Kreiramo istu putanju kao sto je u URL-u(ostajemo na istoj stranici)
    res.redirect('/students/show/' + student_id);
});

module.exports = router;
