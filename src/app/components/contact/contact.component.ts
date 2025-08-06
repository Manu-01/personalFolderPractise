import { Component } from '@angular/core';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-contact',
  standalone: false,
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  constructor(public userService: TaskService) {}
  showEdit: boolean = false;
  user = {
    name: '',
    email: '',
    id: '',
  };

  onsubmit() {
    if (this.user.name && this.user.email) {
      this.userService.addContact(this.user);
      this.user = {
        name: '',
        email: '',
        id: '',
      };
    } else {
      alert('All Fields Required');
    }
  }

  handleshowEdit(user: any) {
    this.showEdit = true;
    this.user.name = user.name;
    this.user.email = user.email;
    this.user.id = user.id;
  }

  onCancel() {
    this.showEdit = false;
    this.user = {
      name: '',
      email: '',
      id: '',
    };
  }

  onUpdate() {
    if (this.user.name && this.user.email) {
      this.userService.editContact(this.user);

      this.user = {
        name: '',
        email: '',
        id: '',
      };
      this.showEdit = false;
    } else {
      alert('All Fields Required');
    }
  }
  handleDelete(id: any) {
    let confirmed = confirm('Are You Sure?');
    if (confirmed) {
      this.userService.deleteContact(id);
    }
  }
}
