import { Component, inject } from '@angular/core';
import { TodosStore } from './store/todos.store';
import { TodosList } from "./todos/todos-list/todos-list";
import { MatProgressSpinner } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-root',
  imports: [TodosList, MatProgressSpinner],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected title = 'signal-store-todo';
  store = inject(TodosStore);

  ngOnInit() {
    this.loadTodos().then(() => {
      console.log('Todos loaded');
    });

  }


  async loadTodos() {
    await this.store.loadAll();
  }
}
