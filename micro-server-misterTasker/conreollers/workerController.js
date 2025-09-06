// workerController.js
const {TaskService} = require('../services/taskService')
const {ExternalService} = require('../services/externalService')

class WorkerController {
  constructor(){
    this.taskService = new TaskService ()
    this.externalService = new ExternalService ()
  }


  static startWorker(req, res) {

    this.externalService.isWorkerOn = true
    this.externalService.runWorker()
      res.statusCode = 200;
      res.setHeader('Content-Type', 'text/plain');
      res.end('Worker Started');
  }

  static stopWorker(req, res) {
    this.externalService.isWorkerOn = false
      res.statusCode = 200;
      res.setHeader('Content-Type', 'text/plain');
      res.end('Worker Stopped');
  }
}

module.exports = WorkerController;
