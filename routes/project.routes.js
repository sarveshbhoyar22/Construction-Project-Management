const { createProject } = require("../controllers/project.controller");
const auth = require("../middleware/auth.middleware");

const router = require("express").Router();


router.post('/create',auth,createProject);

module.exports = router;