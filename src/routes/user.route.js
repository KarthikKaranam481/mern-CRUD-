const userhandler = require("../handlers/handler");
const express = require("express");
const router = express.Router();

router.post("/", userhandler.createuser);
router.get("/", userhandler.getallusers);
router.get("/:id", userhandler.getuserbyid);
router.put("/:id", userhandler.updateuser);
router.delete("/:id", userhandler.deleteuser);

module.exports = router;
