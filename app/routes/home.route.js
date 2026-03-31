const express = require("express");

const routes = express.Router();

const homeController = require("../controller/home.controller");

routes.get("/", homeController.Index);
routes.get("/error", homeController.error);
routes.get("/blank", homeController.blank);
routes.get("/buttons", homeController.buttons);
routes.get("/cards", homeController.cards);
routes.get("/charts", homeController.charts);
routes.get("/forgotpassword", homeController.forgotpassword);
routes.get("/login", homeController.login);
routes.get("/register", homeController.register);
routes.get("/tables", homeController.tables);
routes.get("/utilitiesanimation", homeController.utilitiesanimation);
routes.get("/utilitiesborder", homeController.utilitiesborder);
routes.get("/utilitiescolor", homeController.utilitiescolor);
routes.get("/utilitiesother", homeController.utilitiesother);


module.exports = routes;