const db = require("../database/config");

const index = async (req, res) => {
  const [students] = await db.query(`SELECT * FROM students`);
  res.render('students/index', { title: "Students", students });
};

const create = (req, res) => {
  res.render('students/create', { title: "Create student" });
}

const store = async (req, res) => {   // ubaciti svuda try-catch na svaki zahtev
  const { first_name, last_name, email } = req.body;

  //u SQL-u nikad ne pisaemo prave vrednosti(prepared statements) Da smo stavili direktno vrednosti, onda se baza ne pita, nego sta smo stavili to se pokrece u bazi.
  // Kad stavimo ?, onda baza pita sta su vrednosti, pa ako je drop data base onda baza kaze nikad necu DROP DATA BASE da stavim kao value.
  await db.query(`INSERT INTO students (first_name, last_name, email) VALUES (?, ?, ?)`, [first_name, last_name, email]); // ? su placeholderi za vrednosti koje saljemo u nizu kao drugi parametar(mogu biti i imenovani parametri, ali ovde je lakse sa nizom)
  res.redirect('/students');
}

const show = async (req, res) => {
  const { id } = req.params;
  const [[student]] = await db.query(`SELECT * FROM students WHERE student_id = ?`, [id]);
  const [courses] = await db.query(`SELECT * FROM courses`);

  // Moze umesto zvezdice * da se stavi da hocemo samo instruktora
  // Kada radimo JOIN on u pozadini pravi novu tabelu
  const [enrollments] = await db.query(`SELECT * FROM enrollments 
                                        JOIN courses ON enrollments.course_id = courses.course_id
                                        WHERE student_id = ?`, [id]);
  const [payments] = await db.query(`SELECT * FROM payments
                                     JOIN courses ON payments.course_id = courses.course_id
                                     WHERE student_id = ?`, [id]);
  console.log(payments)

  const displayCourses = [];
  courses.forEach(course => {
    let enrolled = false;  // upisan
    enrollments.forEach(enrollment => {
      if (enrollment.course_id === course.course_id) {
        enrolled = true;
      }
    });
    if (!enrolled) {
      displayCourses.push(course);
    }
  });
  res.render('students/profile', { title: "Students", student: student, courses, enrollments, displayCourses, payments });
}
module.exports = {
  index, create, store, show
};
