const express = require("express");
const router = express.Router();

router.use(['/students', '/courses', '/payments'], info)

router.use("/", require("./home-route"));
router.use("/students", require("./students-route"));
router.use("/courses", require("./courses-route"));
router.use("/enrollments", require("./enrollments-route"));
router.use("/payments", require("./payments-route"));

function info(req, res, next) {
    if (req.session.user) {
        // ovde mozemo da: kad vidimo da ima u sesiji i da jeste logovan, da li ima role admin(superadmin). Ako jeste onda redirect na admin-dashboard
        // ali nismo nego smo otisli na HomeController.login i tamo na /students tj. res.redirect("/students");
        next();
    } else {
        res.redirect("/");
    }
}

module.exports = router;
