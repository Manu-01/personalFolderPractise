import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../services/task.service';
@Component({
  selector: 'app-task',
  standalone: false,
  templateUrl: './task.component.html',

  styleUrl: './task.component.scss',
})
export class TaskComponent {
  title!: '';
  searchValue = '';

  constructor(public taskService: TaskService) {}

  handleAdd() {
    if (this.title?.length > 0) {
      this.taskService.onAdd(this.title);
      this.title = '';
    }
  }

  handleDelete(id: number) {
    this.taskService.onDelete(id);
  }

  handleSeachValue() {
    this.taskService.setSearchValue(this.searchValue);
  }
}
