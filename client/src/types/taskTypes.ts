// src/types/taskTypes.ts

// "ExistingTask" represents a task fetched from the database (with an _id)
// export interface ExistingTask {
//   _id: string;
//   title: string;
//   status: string;
//   description: string;
//   importance: number;
//   createdAt: number;
//   lastTriedAt: number;
//   triesCount: number;
//   doneAt: number;
//   errors: string[];
// }

// // "NewTask" represents a new task you plan to create (no _id yet)
// export interface NewTask {
//   title: string;
//   status: string;
//   description?: string;
//   importance?: number;
// }

// export interface ExistingTask extends NewTask {
//   _id: string;
// }

export interface Task {
  _id?: string,
  title: string,
  status: string,
  description: string
  importance: number,
  createdAt:number,
  lastTriedAt:number|null,
  triesCount: number,
  doneAt:number|null,
  errors: string[]
}