import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BehaviorSubject } from 'rxjs';
import { HeaderComponent } from './components/header/header.component';
import { UserListComponent } from './components/user-list/user-list.component';
import { UserDetailComponent } from './components/user-detail/user-detail.component';
import { User } from './services/api.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HeaderComponent, UserListComponent, UserDetailComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Live Search Demo';
  disableList = false;
  searchTerm$ = new BehaviorSubject<string>('');

  dummyUsername = ''; // for two-way binding demo
  selectedUser?: User; // store the selected user

  // Called when a user is selected from the list
  onUserSelected(user: User) {
    this.selectedUser = user;
  }
}
