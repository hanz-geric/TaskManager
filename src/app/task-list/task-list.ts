import { Component } from '@angular/core';
import { Service } from '../service/service';
import type { Task } from '../service/service';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-list.html',
  styleUrls: ['./task-list.css']
})
export class TaskList {
  tasks: Task[] = [];

  constructor(private taskService: Service) {
    this.tasks = this.taskService.getTasks();
  }

  markTaskAsDone(index: number) {
    this.taskService.markTaskAsDone(index);
    this.tasks = this.taskService.getTasks();
  }
}
