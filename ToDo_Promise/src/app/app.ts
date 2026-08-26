import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface TodoItem {
  id: number;
  text: string;
  completed: boolean;
}

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = 'Todo List';
  protected newTodo = '';
  protected todos: TodoItem[] = [];

  private nextId = 1;

  protected get totalTodos(): number {
    return this.todos.length;
  }

  protected get completedTodos(): number {
    return this.todos.filter((todo) => todo.completed).length;
  }

  protected get pendingTodos(): number {
    return this.totalTodos - this.completedTodos;
  }

  protected addTodo(): void {
    const text = this.newTodo.trim();

    if (!text) {
      return;
    }

    this.todos = [{ id: this.nextId++, text, completed: false }, ...this.todos];
    this.newTodo = '';
  }

  protected toggleTodo(todo: TodoItem): void {
    todo.completed = !todo.completed;
  }

  protected removeTodo(id: number): void {
    this.todos = this.todos.filter((todo) => todo.id !== id);
  }

  protected clearCompleted(): void {
    this.todos = this.todos.filter((todo) => !todo.completed);
  }
}
