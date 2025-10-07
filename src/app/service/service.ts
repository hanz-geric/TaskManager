import { Injectable } from '@angular/core';

export interface Task {
  title: string;
  description: string;
  done?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class Service {
  tasks: Task[] = [];

  constructor() { }

  addTask(task: Task) {
    this.tasks.push({ ...task, done: false });
  }

  getTasks(): Task[] {
    return this.tasks;
  }

  removeTask(index: number) {
    this.tasks.splice(index, 1);
  }
  markTaskAsDone(index: number) {
    if (this.tasks[index]) {
      this.tasks[index].done = !this.tasks[index].done;
    }
  }
}
