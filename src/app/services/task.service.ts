import { computed, Injectable, signal, effect } from '@angular/core';
import { Task } from '../models/task.model';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  constructor() {
    effect(() => console.log(`serach value changeed`, this._contacts()));
  }

  private _tasks = signal<Task[]>([]);
  tasks = this._tasks.asReadonly();

  private _searchValue = signal<any>('');
  searchValue = this._searchValue.asReadonly();

  setSearchValue(value: string) {
    this._searchValue.set(value);
  }

  filteredTask = computed(() =>
    this._tasks().filter((task) => task.title.includes(this.searchValue()))
  );

  onAdd(title: string) {
    const newTask: Task = {
      id: Date.now(),
      title,
      completed: false,
    };

    this._tasks.update((tasks) => [...tasks, newTask]);
  }

  onDelete(id: number) {
    this._tasks.update((tasks) => tasks.filter((task) => task.id != id));
  }

  totalCount = computed(() => this.filteredTask().length);

  taskCompleted = computed(
    () => this.filteredTask().filter((task) => task.completed).length
  );

  taskPending = computed(
    () => this.filteredTask().filter((task) => !task.completed).length
  );

  toggleTask(id: number) {
    this._tasks.update((tasks) =>
      tasks.map((task) =>
        task.id == id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  // creating sihnals for contacto

  private _contacts = signal<any>([]);
  contacts = this._contacts.asReadonly();

  addContact(contact: any) {
    this._contacts.update((contacts) => [
      ...contacts,
      { ...contact, id: Date.now() },
    ]);
  }

  editContact(item: any) {
    this._contacts.update((contacts) =>
      contacts.map((contact: any) =>
        contact.id == item.id
          ? { ...contact, id: item.id, name: item.name, email: item.email }
          : item
      )
    );
  }
  deleteContact(id: any) {
    this._contacts.update((contacts) =>
      contacts.filter((contact: any) => contact.id != id)
    );
  }
  totalContacts = computed(() => this._contacts().length);
}
