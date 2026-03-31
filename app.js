const express = require("express");
const ejs = require("ejs");

const app = express();

app.set("view engine", "ejs");
app.set("views", "views");

app.use(express.static("public"));

const homeRouters = require("./app/routes/home.route");
app.use(homeRouters);

const PORT = 4003;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
