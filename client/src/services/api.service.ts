

import axios from 'axios';
import {Task} from '../types/taskTypes'
import {FilterOptions , Filters} from '../types/filters'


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

 async function filterTasks(filters: Filters, opts: FilterOptions = {}): Promise<Task[]> {
  // "Partial<Task>" means you can pass only some fields, not necessarily the entire Task object
  const response = await axios.post<Task[]>(`${API_URL}/filterTasks`, filters,   { signal: opts?.signal } );
  return response.data;
}
 async function activateTask(data: any): Promise<Task> {
  // "Partial<Task>" means you can pass only some fields, not necessarily the entire Task object
  const response = await axios.post<Task>(`${API_URL}/startTask`, data);
  return response.data;
}

// export all in one statement
export {
  // getTasks,
  // activateTask,
  createTask,
  // deleteTask
};

const apiService = {
  activateTask,
  createTask,
  // getTasks,
  // activateTask,
  filterTasks
  // ...
};

// ...and export it as default
export default apiService;


