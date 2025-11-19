const index = (req, res) => {
  // res.render("students/index", { title: "Students" });
  res.send("Students Page");
};

module.exports = {
  index,
};
