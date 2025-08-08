import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Task } from '../../models/task.model';
import { TaskService } from '../../services/task.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task',
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './task.component.html',
  styleUrl: './task.component.scss'
})
export class TaskComponent implements OnInit{

  task$!: Observable<Task[]>;
  newTask: string = '';
  newDescription: string = '';

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.task$ = this.taskService.getTasks();
  }

  addTask() {
    if (!this.newTask.trim() || !this.newDescription.trim()) return;

    const task: Task = {
      name: this.newTask,
      description: this.newDescription,
      isCompleted: false
    }

    this.taskService.addTask(task).subscribe(() => {
      this.newTask = '';
      this.newDescription = '';
      this.task$ = this.taskService.getTasks();
    });
  }
}
