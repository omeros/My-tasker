

import axios from 'axios';
import {Task} from '../types/taskTypes'

const API_URL = 'http://localhost:3001/api/task';

// function getTasks(): Promise<Task[]> {  }
// function activateTask(taskId: string): Promise<Task> { }
// async function createTask(data: Partial<Task>): Promise<Task> {
//       const ans = await axios.post
//  }

 async function createTask(taskData: Task): Promise<Task> {
  // "Partial<Task>" means you can pass only some fields, not necessarily the entire Task object
  const response = await axios.post<Task>(`${API_URL}/createTask`, taskData);
  return response.data;
}
// function deleteTask(taskId: string): Promise<void> {  }

// export all in one statement
export {
  // getTasks,
  // activateTask,
  createTask,
  // deleteTask
};

const serviceApiService = {
  createTask,
  // getTasks,
  // activateTask,
  // ...
};

// ...and export it as default
export default serviceApiService;


