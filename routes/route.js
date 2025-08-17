const router = require("express").Router();
const authroute = require("./auth.routes");

router.use('/auth',authroute);

module.exports = router;