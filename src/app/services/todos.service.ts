import { Injectable } from "@angular/core";
import { TODOS } from "../model/mock-data";
import { Todo } from "../model/todo.model";

@Injectable({
  providedIn: "root",
})
export class TodosService {

  async getTodos() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(TODOS);
      }, 1000);
    });
  }

  async addTodo(todo: Partial<Todo>): Promise<Todo> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newTodo = {
          id: Math.random().toString(36).substring(2, 9),
          title: todo.title || '',
          completed: false,
        };
        resolve(newTodo);
      }, 1000);
    });
  }

  async deleteTodo(id: string): Promise<void> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const index = TODOS.findIndex((todo) => todo.id === id);
        if (index !== -1) {
          TODOS.splice(index, 1);
        }
        resolve();
      }, 1000);
    });
  }
}
