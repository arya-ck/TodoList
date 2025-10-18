import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AddTodo } from '../add-todo/add-todo';
import { TodoItem } from "../todo-item/todo-item";

@Component({
  selector: 'app-todo-list',
  imports: [CommonModule, AddTodo, TodoItem],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.css'
})
export class TodoList {
  private lastId = 0;
  public list: TODO[] = [];
  public showAddModal: boolean = false;

  displayAddModal() {
    this.showAddModal = true;
  }

  public addItemToList(item: TODO): void {
    this.showAddModal = false;
    this.list.push({ ...item, date: new Date(item.date), id: this.lastId++ });
    this.list = [...this.list.sort((a, b) => {
      return a.date.getTime() > b.date.getTime() ? 1 : -1;
    })];
  }

  public markAsDone(id: number): void {
    let item = this.list.find((i) => i.id === id);
    if (item) {
      item.done = !item.done;
    }
  }
  
  public removeFromList(id: number): void {
    let idx = this.list.findIndex((i) => i.id === id);
    if (idx !== undefined) {
      this.list.splice(idx, 1);
      this.list = [...this.list];
    }
  }
}
