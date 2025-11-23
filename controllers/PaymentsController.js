const db = require("../database/config");

const index = async (req, res) => {
    // Ovde nema WHERE jer hocemo sve uplate svih studenata za sve kurseve u index-u
    const [payments] = await db.query(`SELECT * FROM payments
                                        JOIN students ON payments.student_id = students.student_id
                                        JOIN courses ON payments.course_id = courses.course_id`);
    // const sum = payments.reduce((acc, payment) => acc + payment.amount, 0);   // a moglo je i froEach
    const [[sum]] = await db.query(`SELECT SUM(amount) as total FROM payments`); // ovo je drugi nacin(da nam baza vrati podatke) Ne zna ni Danilo koji je brzi nacin, dal ovaj ili prethodni
    res.render('payments/index', { title: "Payments", payments, sum });
};

const store = async (req, res) => {   // ubaciti svuda try-catch na svaki zahtev
    const { student_id, course_id, amount } = req.body;
    await db.query(`INSERT INTO payments (student_id, course_id, amount) VALUES (?, ?, ?)`, [student_id, course_id, amount]);
    res.redirect('/students/show/' + student_id);
}

module.exports = {
    index, store
};
