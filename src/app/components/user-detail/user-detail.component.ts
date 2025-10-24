import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { User } from '../../services/api.service';

@Component({
  selector: 'app-user-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-detail.component.html',
  styleUrls: ['./user-detail.component.css']
})
export class UserDetailComponent {
  @Input() user?: User;
}
