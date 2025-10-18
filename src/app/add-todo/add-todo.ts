import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-todo',
  imports: [FormsModule],
  templateUrl: './add-todo.html',
  styleUrl: './add-todo.css'
})
export class AddTodo {
  item: TODO = {} as TODO;
  @Output() addEvent = new EventEmitter();
  @Output() cancelEvent = new EventEmitter();
}
