import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Task } from '../../models/task.model';
import { TaskService } from '../../services/task.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-task',
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    ButtonModule,
    InputTextModule,
  ],
  templateUrl: './task.component.html',
  styleUrl: './task.component.scss'
})
export class TaskComponent implements OnInit{

  tasks$!: Observable<Task[]>;
  newTask: string = '';
  newDescription: string = '';

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.tasks$ = this.taskService.getTasks();
    this.tasks$.subscribe(tasks => {
      console.log('Valor de tasks$', tasks);
    });
  }

  addTask() {
    console.log("nombre tarea", this.newTask);
    console.log("descripcion tarea", this.newDescription);
    if (!this.newTask.trim() || !this.newDescription.trim()) return;

    const task: Task = {
      name: this.newTask,
      description: this.newDescription
    }

    console.log("task creada", task);
    
    this.taskService.addTask(task).subscribe(() => {
      this.newTask = '';
      this.newDescription = '';
      this.tasks$ = this.taskService.getTasks();
    });
  }
}
