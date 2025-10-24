import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService, User } from '../../services/api.service';
import { BehaviorSubject, of, Subscription } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap, map, catchError } from 'rxjs/operators';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css']
})
export class UserListComponent implements OnInit, OnDestroy {
  @Input() disabled = false;
  @Input() searchTerm$!: BehaviorSubject<string>;
  @Output() userSelected = new EventEmitter<User>(); // <— added

  users: User[] = [];
  error = '';
  private sub = new Subscription();

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.sub.add(
      this.searchTerm$
        .pipe(
          debounceTime(300),
          distinctUntilChanged(),
          map(term => term.trim()),
          switchMap(term =>
            this.api.searchUsers(term).pipe(
              catchError(err => {
                this.error = 'Failed to load users';
                console.error(err);
                return of([] as User[]);
              })
            )
          )
        )
        .subscribe(results => {
          this.error = '';
          this.users = results;
        })
    );

    this.api.getUsers().subscribe(users => (this.users = users));
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  select(user: User) {
    this.userSelected.emit(user); // notify parent
  }
}

