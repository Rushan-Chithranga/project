const express = require("express");
const router = express.Router();
//Insert Model
const task = require("../Model/taskModel")
//Insert task Controller
const taskController = require("../Controllers/taskController");

router.get("/",taskController.getAlltask);
router.post("/",taskController.addtask);
router.get("/:id",taskController.getById);
router.put("/:id",taskController.updatetask);
router.delete("/:id",taskController.deletetask);
router.get("/date/:date", taskController.getTasksByDate);


//export
module.exports = router;
