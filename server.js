const express = require("express");
const app = express();
const expressSession = require('express-session')

app.set("view engine", "ejs");

app.use(express.json());
app.use(express.urlencoded({ extended: true })); // dobili smo body property da mogu da citam
app.use(express.static(__dirname + "/public"));
app.use(express.static(__dirname + "/node_modules/bootstrap/dist"));
app.use(express.static(__dirname + "/node_modules/bootstrap-icons/font")); // icons

app.use(expressSession({ // sada imamo session-object na body-ju(dostupan je na SVIM ROUTES-ima)
  secret: 'secret',
  resave: false,   // dal da ti cuva celu sesiju(false znaci da moze da ga gasi)
  saveUninitialized: true,
  // cookie: { secure: true } // radi samo na https
}))

app.use("/", require("./routes"));

app.listen(process.env.PORT, () => {
  console.log("Server is running on port " + process.env.PORT);
});
