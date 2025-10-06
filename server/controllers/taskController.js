const {TaskService} = require('../services/taskService')


class TaskController{
  constructor(){
    this.taskService = new TaskService ()
  }


  async filterTasks(req,res){
    console.log('filterTasks=====>',  req.body);
    const  { importances, statuses, freeText} = req.body
    const filters = { importances, statuses, freeText} 
    const ans =  await this.taskService.filterTasks(filters)
    console.log('TaskController - filterTasks:',ans);
    
    res.send(ans)
  }



  async getTasks(req,res){
    console.log('getTasks');
    const ans =  await this.taskService.getTasks()
    res.send(ans)
  }
  
  async createTask(req, res){  
    console.log('TaskController - createTask:',req.body);
    let task = req.body
    const ans = await this.taskService.createTask(task)
    console.log('coming back from the db after createTask:',ans);
    
    res.send(ans)
  }

  async readTask(req, res){
    console.log('readTask');
    const taskId = req.params.taskId;
    const ans = await this.taskService.readTask(taskId)
    console.log('readTask:',ans);
    res.send(ans)
  }

  async updateTask(req, res){
    console.log('updateTask');
    const {task_id, updates} = req.body
    console.log('task_id, updates',task_id, updates);
    const ans = await this.taskService.updateTask(task_id, updates)
    res.send(ans)
  }

  async deleteTask(req, res){
    console.log('deleteTask');
    const task_id = req.body.task_id
    console.log('taskId:',task_id);
    const ans = await this.taskService.deleteTask(task_id)
    console.log( 'deleteTask========== ans ===>',ans);
  
    res.send(ans)
  }

  async  performTask(req, res) {
    const task_id = req.body.task_id
      console.log('task_id:',task_id);
      const task = await this.taskService.readTask(task_id)
      console.log('performTask - readTask:',task);
      const ans = await this.taskService.performTask(task)
      console.log('after - performTask:',ans);
      
      res.send(ans)
  }

  async  runWorker() { 
    // The isWorkerOn is toggled by the button: "Start/Stop Task Worker" 
    if (!isWorkerOn) return
      var delay = 5000
      try {
        const task = await this.taskService.getNextTask() 
        if (task) { 
          try {
            await this.taskService.performTask(task) } 
            catch (err) {
              console.log(`Failed Task`, err) }
              finally { delay = 1 } 
            } else {
              console.log('Snoozing... no tasks to perform') } 
        } catch(err) {
              console.log(`Failed getting next task to execute`, err) 
        }
        finally {
              setTimeout(runWorker, delay) 
        } 
  }
}
module.exports = {TaskController}
