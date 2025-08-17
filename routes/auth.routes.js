const router = require("express").Router();
const {login,register, logout, refresh} = require("../controllers/auth.controller");

router.post('/register',register);
router.post('/login',login);
router.post('/logout',logout);
router.post('/refresh',refresh);

module.exports = router;

