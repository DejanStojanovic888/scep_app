const db = require("../database/config");

const index = (req, res) => {
  res.render("index", { title: "Home" });
};

const login = async (req, res) => {
  const { email, password } = req.body;
  const [user] = await db.query("SELECT * FROM admins WHERE email = ? AND password = ?", [email, password]);
  if (user.length > 0) {
    req.session.user = user[0]; // najbolje je cuvati samo ID u session objektu(ali ovde cuvamo ceo objekat)
    res.redirect("/students");
  } else {
    res.redirect("/");
  }
}

const logout = async (req, res) => {
  req.session.destroy(); // unistava session objekat
  res.redirect("/");
}

  module.exports = {
    index, login, logout
  };
