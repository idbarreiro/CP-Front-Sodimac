import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Task } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private apiUrl = "https://localhost:44386/api/Task"

  constructor(private http: HttpClient) { }

  getTasks(): Observable<Task[]> {
    return this.http.get<{ succeeded: boolean; message: string; data: Task[] }>(this.apiUrl)
    .pipe(
      map(response => response.data)  // extrae solo el array data
    );
  }

  addTask(task: Task): Observable<Task> {
    //const headers = { 'Content-Type': 'application/json' };
    return this.http.post<Task>(this.apiUrl, task);
  }
}
