const router = require("express").Router();
const authroute = require("./auth.routes");
const projectroute = require("./project.routes");

router.use('/auth',authroute);
router.use('/project',projectroute)

module.exports = router;