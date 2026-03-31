class Homecontroller {

    async Index(req, res){
        res.render("index");
    }

    async error(req, res){
        res.render("error");
    }

    async blank(req, res){
        res.render("blank");
    }

    async buttons(req, res){
        res.render("buttons");
    }

    async cards(req, res){
        res.render("cards");
    }

    async charts(req, res){
        res.render("charts");
    }

    async forgotpassword(req, res){
        res.render("forgotpassword");
    }

    async login(req, res){
        res.render("login");
    }

    async register(req, res){
        res.render("register");
    }

    async tables(req, res){
        res.render("tables");
    }

    async utilitiesanimation(req, res){
        res.render("utilitiesanimation");
    }
    
    async utilitiesborder(req, res){
        res.render("utilitiesborder");
    }

    async utilitiescolor(req, res){
        res.render("utilitiescolor");
    }

    async utilitiesother(req, res){
        res.render("utilitiesother");
    }
}


module.exports = new Homecontroller();