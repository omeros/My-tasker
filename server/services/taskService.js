const { MongoClient } = require('mongodb');
// const { getDB } = require('../config/databas');
const { getDB } = require('../bin/www');
const {execute } = require('./externalService')
const ObjectId = require('mongodb').ObjectId

class TaskService {
  constructor() {
    // this.uri = 'mongodb://localhost:27017/task_db'; // Update with your actual MongoDB URI
    // this.client = new MongoClient(this.uri);
    this.db = getDB();
    this.externalService = execute 
  }

  // async connect() {
  //   if (!this.db) {
  //     try {
  //       await this.client.connect();
  //       this.db = this.client.db('task_db'); // Set your database name
  //       console.log('Connected to MongoDB');
  //     } catch (error) {
  //       console.error('Connection failed', error);
  //     }
  //   }
  // }
  async filterTasks(filters){
   // const  { importances, statuses, freeText} = filters
    console.log(' TaskService, -  filterTasks() - request:', filters);
    // const esc = freeText.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    // const re = new RegExp(esc, "i");
    // const ans = await this.db.collection("task")
    //   .find({
    //     importance: { $in: importances },
    //     statuses:   { $in: statuses },     
    //     title:   { $regex: re },         
    //   })
    //   .toArray();
    const toLowerArray = (arr) => (arr ?? []).map(s => s.trim().toLowerCase()).filter(Boolean);
    const importances = filters.importances ?? [];
    const statusesIn  = toLowerArray(filters.statuses);
    const freeText    = (filters.freeText ?? "").trim();
    const query = {};
    if (importances?.length) query.importance = { $in: importances };
    if (statusesIn?.length)    query.status   = { $in: statusesIn };
    if (freeText) {
      const esc = freeText.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); 
      query.title = new RegExp(esc, "i");
    }
    const ans = await this.db.collection("task").find(query).toArray();
    console.log('TaskService - filterTasks - Answer:===============>', ans);
    return ans
  }

  async createTask(task) {
    try {
      task.createdAt = Date.now()
      task.status = 'new'
      const result = await this.db.collection('task').insertOne(task);
      const newTask = await this.db.collection('task').findOne({ _id: result.insertedId });
      console.log('newTask============================>:',newTask);
      return newTask;
    } catch (error) {
      console.error('Error creating task', error);
    }
  }

  async readTask(taskId) {  
    taskId = String(taskId) //({ '_id': ObjectId(storyId) })
    try {
      const task = await this.db.collection('task').findOne({ '_id': new ObjectId( taskId )});
      return task;
    } catch (error) {
      console.error('Error reading task', error);
    }
  }

  async updateTask(taskId, updates) {
    try {
      const result = await this.db.collection('task').updateOne({ _id: new ObjectId(taskId) }, { $set: updates });
      return result;
    } catch (error) {
      console.error('Error updating task', error);
    }
  }

  async deleteTask(task_id) {
    try {
      const result = await this.db.collection('task').deleteOne({ _id: new ObjectId(task_id) });
      return result;
    } catch (error) {
      console.error('Error deleting task', error);
    }
  }

  async getTasks() {
    try {
      const tasks = await this.db.collection('task').find().toArray();
      return tasks;
    } catch (error) {
      console.error('Error fetching tasks', error);
    }
  }

  async close() {
    await this.client.close();
    console.log('Connection to MongoDB closed');
  }
  async  performTask(task) {
    try { 
      console.log('inside - performTask');
      
       // TODO: update task status to running and save to DB 
        task.status = 'running'
        const ansUpdateTask = await this.updateTask(task._id, task)
        console.log('ansUpdateTask:',ansUpdateTask);
        
        // TODO: execute the task using: externalService.execute 
        const ans =  await this.externalService(task)
        console.log('execute:',ans);
        
        // TODO: update task for success (doneAt, status) 
        task.status = 'done'
        task.doneAt = Date.now()
      } catch (error) { 
        console.log('error============>:',error);
        
        // TODO: update task for error: status, errors 
        task.status = 'failed'
        task.errors.push(error)
      } 
      finally { 
          // TODO: update task lastTried, triesCount and save to DB 
          task.lastTried = Date.now()
          task.triesCount++
          console.log('task before update in finally:',task);
          
          const ans = await this.updateTask(task._id, task)
          console.log('ans from - updateTask:',ans);
          
          return task
      } 
    }

    async getNextTask() {
      // Filter out tasks that are done or not eligible for retry
      const eligibleTasks = tasks.filter(task => task.status !== 'done' && task.doneAt === null && task.triesCount < 5);
      // Sort tasks by triesCount, importance (descending), and lastTriedAt (ascending)
      eligibleTasks.sort((a, b) => {
          // Primary: fewer triesCount
          if (a.triesCount !== b.triesCount) {
              return a.triesCount - b.triesCount;
          }
          // Secondary: higher importance
          if (a.importance !== b.importance) {
              return b.importance - a.importance;
          }
          // Tertiary: older lastTriedAt
          return a.lastTriedAt - b.lastTriedAt;
      });
      // Return the first task from the sorted array, if any
      return eligibleTasks[0];
    }
  






    
}
module.exports = {TaskService}