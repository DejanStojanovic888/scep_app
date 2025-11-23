const express = require("express");
const router = express.Router();
const StudentsController = require("../controllers/StudentsController");

// router.use(info) //ovo je GUARDIAN i vazi za SVE ROUTE-ove ispod(students route)
// // nijedna ruta, ovde ispod, ne moze da se pozove ako nije prosao kroz ovaj middleware info

// ovde ide samo '/' 1 44 00
router.get("/", StudentsController.index);

router.get('/create', StudentsController.create)

router.get('/show/:id', StudentsController.show)

router.post('/create', StudentsController.store)

// // ovo je GUARDIAN za STUDENTS ROUTE(kada kliknemo na /students, prvo ide kroz ovaj middleware info pa tek onda u controller)
// function info(req, res, next) {
//     if (req.session.user) {
//         // ovde mozemo da: kad vidimo da ima u sesiji i da jeste logovan, da li ima role admin(superadmin). Ako jeste onda redirect na admin-dashboard
//         next();
//     } else {
//         res.redirect("/");
//     }
// }

module.exports = router;
