import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  @Input() username: string | undefined;
  @Output() usernameChange = new EventEmitter<string>();
  @Output() searchChange = new EventEmitter<string>();
  @Output() toggleList = new EventEmitter<boolean>();

  // 👇 define the missing property
  listVisible = true;

  // 👇 define the missing method
  onSearch(event: Event) {
    const input = event.target as HTMLInputElement;
    this.searchChange.emit(input.value);
  }

  onUsernameChange(newValue: string) {
    this.usernameChange.emit(newValue);
  }

  toggleListVisibility() {
    this.listVisible = !this.listVisible;     // flip local state
    this.toggleList.emit(this.listVisible);   // notify parent
  }

}
