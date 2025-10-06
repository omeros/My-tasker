const {TaskController} = require('../controllers/taskController')
const taskController = new TaskController()
var express = require('express');
var router = express.Router();

//GET
router.get('/getTasks',(req, res) => taskController.getTasks(req, res));
router.get('/readTask/:taskId',(req, res) => taskController.readTask(req, res));

//POST
router.post('/createTask',(req, res) => taskController.createTask(req, res));
router.post('/updateTask',(req, res) => taskController.updateTask(req, res));
router.post('/deleteTask',(req, res) => taskController.deleteTask(req, res));
router.post('/1234/start',(req, res) => taskController.performTask(req, res));
router.post('/startTask',(req, res) => taskController.performTask(req, res));
router.post('/filterTasks',(req, res) => taskController.filterTasks(req, res));

module.exports = router;